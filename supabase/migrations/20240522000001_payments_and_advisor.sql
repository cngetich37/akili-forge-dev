-- M-PESA Transactions and Advisor Logic Extension

-- 7. M-PESA Transactions Table
CREATE TABLE IF NOT EXISTS public.mpesa_transactions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) NOT NULL,
    checkout_request_id TEXT UNIQUE NOT NULL,
    amount DECIMAL NOT NULL,
    phone_number TEXT NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed')),
    transaction_date TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    raw_response JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- RLS for M-PESA Transactions
ALTER TABLE public.mpesa_transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own transactions." ON public.mpesa_transactions
    FOR SELECT USING (auth.uid() = user_id);

-- Function to handle successful payment and upgrade user
CREATE OR REPLACE FUNCTION public.upgrade_user_plan()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'completed' THEN
    UPDATE public.profiles
    SET plan = 'pro'
    WHERE id = NEW.user_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_payment_completed
  AFTER UPDATE OF status ON public.mpesa_transactions
  FOR EACH ROW
  WHEN (NEW.status = 'completed')
  EXECUTE FUNCTION public.upgrade_user_plan();

-- 8. Advisor Chat History
CREATE TABLE IF NOT EXISTS public.advisor_chats (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) NOT NULL,
    message TEXT NOT NULL,
    response TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- RLS for Advisor Chats
ALTER TABLE public.advisor_chats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own chats." ON public.advisor_chats
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own chats." ON public.advisor_chats
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Function to check and increment advisor usage
CREATE OR REPLACE FUNCTION public.check_advisor_limit()
RETURNS BOOLEAN AS $$
DECLARE
    user_plan TEXT;
    today_count INTEGER;
BEGIN
    -- Get user plan
    SELECT plan INTO user_plan FROM public.profiles WHERE id = auth.uid();
    
    -- If pro or team, always allowed
    IF user_plan IN ('pro', 'team') THEN
        RETURN TRUE;
    END IF;

    -- Get today's usage for free users
    SELECT message_count INTO today_count 
    FROM public.advisor_usage 
    WHERE user_id = auth.uid() AND usage_date = CURRENT_DATE;

    IF today_count IS NULL THEN
        -- First message today
        INSERT INTO public.advisor_usage (user_id, usage_date, message_count)
        VALUES (auth.uid(), CURRENT_DATE, 1);
        RETURN TRUE;
    ELSIF today_count < 5 THEN
        -- Within limit
        UPDATE public.advisor_usage 
        SET message_count = message_count + 1
        WHERE user_id = auth.uid() AND usage_date = CURRENT_DATE;
        RETURN TRUE;
    ELSE
        -- Limit reached
        RETURN FALSE;
    END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;