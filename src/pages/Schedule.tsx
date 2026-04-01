import React, { useState, useEffect } from 'react'
import { Calendar as CalendarIcon, Clock, Filter, Plus, CheckCircle2, MoreVertical } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { format, parseISO } from 'date-fns'
import { supabase } from '../lib/supabase'
import { Tables } from '../types/supabase'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter,
  DialogDescription
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Calendar } from '@/components/ui/calendar'
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

type ScheduleEvent = Tables<'schedules'>

const Schedule: React.FC = () => {
  const [events, setEvents] = useState<ScheduleEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  
  // New Event Form State
  const [newTitle, setNewTitle] = useState('')
  const [newDesc, setNewDesc] = useState('')
  const [newCategory, setNewCategory] = useState<string>('Work')
  const [newStartTime, setNewStartTime] = useState('')
  const [newEndTime, setNewEndTime] = useState('')
  const [newDate, setNewDate] = useState<Date | undefined>(new Date())

  const fetchEvents = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('schedules')
        .select('*')
        .order('start_time', { ascending: true })
      
      if (error) throw error
      setEvents(data || [])
    } catch (error: any) {
      console.error('Error fetching events:', error)
      toast.error('Failed to load schedule')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEvents()
  }, [])

  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle || !newStartTime || !newEndTime || !newDate) {
      toast.error('Please fill in all required fields')
      return
    }

    try {
      const { data: { session } } = await supabase.auth.getSession()
      const user = session?.user
      
      if (!user) {
        toast.error('Authentication required', {
          description: 'Please sign in to manage your schedule.'
        })
        return
      }

      const startDateTime = new Date(newDate)
      const [startH, startM] = newStartTime.split(':')
      startDateTime.setHours(parseInt(startH), parseInt(startM))
      
      const endDateTime = new Date(newDate)
      const [endH, endM] = newEndTime.split(':')
      endDateTime.setHours(parseInt(endH), parseInt(endM))

      const { error } = await supabase.from('schedules').insert([{
        user_id: user.id,
        title: newTitle,
        description: newDesc,
        category: newCategory as any,
        start_time: startDateTime.toISOString(),
        end_time: endDateTime.toISOString(),
        status: 'scheduled'
      }])

      if (error) throw error
      
      toast.success('Milestone forged successfully!')
      setIsDialogOpen(false)
      resetForm()
      fetchEvents()
    } catch (error: any) {
      console.error('Error adding event:', error)
      toast.error('Failed to create milestone')
    }
  }

  const handleDeleteEvent = async (id: string) => {
    try {
      const { error } = await supabase.from('schedules').delete().eq('id', id)
      if (error) throw error
      
      setEvents(events.filter(e => e.id !== id))
      toast.success('Milestone removed from forge')
    } catch (error: any) {
      console.error('Error deleting event:', error)
      toast.error('Failed to delete milestone')
    }
  }

  const handleUpdateStatus = async (id: string, status: string) => {
    try {
      const { error } = await supabase.from('schedules').update({ status: status as any }).eq('id', id)
      if (error) throw error
      
      setEvents(events.map(e => e.id === id ? { ...e, status } : e))
      toast.success(`Milestone ${status}`)
    } catch (error: any) {
      console.error('Error updating status:', error)
      toast.error('Failed to update milestone')
    }
  }

  const resetForm = () => {
    setNewTitle('')
    setNewDesc('')
    setNewCategory('Work')
    setNewStartTime('')
    setNewEndTime('')
    setNewDate(new Date())
  }

  const filteredEvents = selectedDate 
    ? events.filter(e => {
        const d = parseISO(e.start_time)
        return format(d, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd')
      })
    : events

  const getCategoryColor = (category: string | null) => {
    switch (category) {
      case 'Work': return 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
      case 'Meeting': return 'bg-[#BE0000]/10 text-[#BE0000] border border-[#BE0000]/20'
      case 'Study': return 'bg-green-500/10 text-green-400 border border-green-500/20'
      case 'Personal': return 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
      default: return 'bg-gray-500/10 text-gray-400 border border-gray-500/20'
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black tracking-tight mb-2">Forge Schedule</h1>
          <p className="text-gray-400 text-lg">Your mission control for upcoming builds and collaborations.</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#BE0000] text-white hover:bg-[#a00000] rounded-2xl px-8 py-7 h-auto font-black shadow-xl shadow-[#BE0000]/20 gap-3 text-lg">
              <Plus className="w-5 h-5" />
              Forge New Milestone
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#0D1B2A] border-white/10 text-white sm:max-w-[500px] rounded-[2rem]">
            <DialogHeader>
              <DialogTitle className="text-2xl font-black">Create Milestone</DialogTitle>
              <DialogDescription className="text-gray-400">Map out your next big move in the African tech space.</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleAddEvent} className="space-y-6 pt-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title" className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Title</Label>
                  <Input 
                    id="title" 
                    value={newTitle} 
                    onChange={e => setNewTitle(e.target.value)}
                    placeholder="e.g., Akili Forge Demo Day" 
                    className="bg-white/5 border-white/10 rounded-2xl px-5 py-6 focus:ring-2 focus:ring-[#BE0000] border-2 transition-all"
                    required
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category" className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Category</Label>
                    <Select value={newCategory} onValueChange={setNewCategory}>
                      <SelectTrigger className="bg-white/5 border-white/10 rounded-2xl h-14 px-5 border-2 transition-all">
                        <SelectValue placeholder="Category" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#16213E] border-white/10 text-white">
                        <SelectItem value="Work">Work Session</SelectItem>
                        <SelectItem value="Meeting">Community Sync</SelectItem>
                        <SelectItem value="Study">Deep Learning</SelectItem>
                        <SelectItem value="Personal">Personal Hack</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="date" className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full bg-white/5 border-white/10 rounded-2xl h-14 justify-start font-bold border-2 transition-all hover:bg-white/10 text-white">
                          <CalendarIcon className="mr-2 h-4 w-4 text-[#BE0000]" />
                          {newDate ? format(newDate, "MMM do, yyyy") : <span>Select Date</span>}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 bg-[#16213E] border-white/10" align="start">
                        <Calendar
                          mode="single"
                          selected={newDate}
                          onSelect={setNewDate}
                          initialFocus
                          className="text-white"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-2">
                    <Label htmlFor="start" className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Start</Label>
                    <Input 
                      id="start" 
                      type="time" 
                      value={newStartTime} 
                      onChange={e => setNewStartTime(e.target.value)}
                      className="bg-white/5 border-white/10 rounded-2xl h-14 px-5 border-2 transition-all"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="end" className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">End</Label>
                    <Input 
                      id="end" 
                      type="time" 
                      value={newEndTime} 
                      onChange={e => setNewEndTime(e.target.value)}
                      className="bg-white/5 border-white/10 rounded-2xl h-14 px-5 border-2 transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="desc" className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Notes</Label>
                  <Textarea 
                    id="desc" 
                    value={newDesc} 
                    onChange={e => setNewDesc(e.target.value)}
                    placeholder="Add specific goals or reminders..." 
                    className="bg-white/5 border-white/10 rounded-2xl px-5 py-4 min-h-[100px] border-2 transition-all resize-none"
                  />
                </div>
              </div>
              <DialogFooter className="gap-3">
                <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)} className="rounded-2xl h-14 px-8 text-gray-400 hover:text-white hover:bg-white/5 font-bold">
                  Discard
                </Button>
                <Button type="submit" className="bg-[#BE0000] text-white hover:bg-[#a00000] rounded-2xl h-14 px-10 font-black shadow-lg shadow-[#BE0000]/20">
                  Forge Milestone
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 min-h-[600px] relative overflow-hidden">
            <div className="flex items-center justify-between mb-10 relative z-10">
              <div>
                <h2 className="text-2xl font-black flex items-center gap-3">
                  <CalendarIcon className="w-6 h-6 text-[#BE0000]" />
                  {selectedDate ? format(selectedDate, 'MMMM do, yyyy') : 'All Milestones'}
                </h2>
                <p className="text-sm text-gray-500 mt-1">Manage your builds and syncs.</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" className="bg-white/5 border-white/10 rounded-2xl hover:bg-white/10 text-white h-12 w-12 border-2">
                  <Filter className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-5 relative z-10">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-40 text-gray-500">
                  <div className="w-12 h-12 border-4 border-[#BE0000] border-t-transparent rounded-full animate-spin mb-6" />
                  <p className="font-black uppercase tracking-widest text-xs">Connecting to Forge...</p>
                </div>
              ) : filteredEvents.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center py-40 text-gray-500 bg-white/[0.02] rounded-[2rem] border-4 border-dashed border-white/5"
                >
                  <div className="w-20 h-20 bg-white/5 rounded-[2rem] flex items-center justify-center mb-6">
                    <CalendarIcon className="w-10 h-10 opacity-20 text-[#BE0000]" />
                  </div>
                  <p className="font-black text-white text-lg">Forge is Empty</p>
                  <p className="text-sm max-w-xs text-center mt-2 px-10">No milestones found for this day. Time to start building something amazing.</p>
                  <Button 
                    onClick={() => setIsDialogOpen(true)}
                    variant="ghost" 
                    className="mt-8 text-[#BE0000] hover:text-[#BE0000] hover:bg-[#BE0000]/10 font-black uppercase tracking-widest text-[10px]"
                  >
                    Create First Milestone
                  </Button>
                </motion.div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {filteredEvents.map((event, i) => (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: i * 0.05 }}
                      key={event.id}
                      className={`group flex flex-col sm:flex-row sm:items-center gap-6 p-6 bg-white/5 border-2 border-white/10 rounded-[2rem] hover:border-[#BE0000]/40 transition-all duration-500 ${event.status === 'completed' ? 'grayscale opacity-50 bg-transparent' : ''}`}
                    >
                      <div className="w-16 h-16 bg-white/5 rounded-2xl flex flex-col items-center justify-center text-center border-2 border-white/5 group-hover:bg-[#BE0000]/5 group-hover:border-[#BE0000]/20 transition-all">
                        <span className="text-[10px] font-black uppercase text-[#BE0000] mb-0.5">{format(parseISO(event.start_time), 'MMM')}</span>
                        <span className="text-2xl font-black">{format(parseISO(event.start_time), 'dd')}</span>
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-3 mb-2">
                           <Badge variant="outline" className={`text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${getCategoryColor(event.category)}`}>
                             {event.category}
                           </Badge>
                           {event.status === 'completed' && (
                             <Badge variant="secondary" className="text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest bg-green-500/10 text-green-400 border border-green-500/20">
                               Completed
                             </Badge>
                           )}
                        </div>
                        <h3 className={`text-xl font-bold transition-colors ${event.status === 'completed' ? 'line-through text-gray-500' : 'text-white'}`}>
                          {event.title}
                        </h3>
                        <div className="flex items-center gap-4 mt-2 text-gray-500 font-bold">
                          <span className="flex items-center gap-1.5 text-xs uppercase tracking-tight">
                            <Clock className="w-3.5 h-3.5 text-[#BE0000]" />
                            {format(parseISO(event.start_time), 'h:mm a')} - {format(parseISO(event.end_time), 'h:mm a')}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {event.status !== 'completed' ? (
                          <Button 
                            onClick={() => handleUpdateStatus(event.id, 'completed')}
                            className="bg-white/5 hover:bg-green-500 text-white hover:text-black rounded-xl h-12 px-5 font-black text-xs transition-all duration-300 border border-white/10 hover:border-green-500"
                          >
                            Complete
                          </Button>
                        ) : (
                          <Button 
                             onClick={() => handleUpdateStatus(event.id, 'scheduled')}
                             variant="ghost" 
                             className="h-12 px-5 font-bold text-xs hover:bg-white/5"
                          >
                            Restore
                          </Button>
                        )}
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-12 w-12 text-gray-500 hover:text-white rounded-xl hover:bg-white/5">
                              <MoreVertical className="w-5 h-5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="bg-[#16213E] border-white/10 text-white rounded-2xl p-2">
                            <DropdownMenuItem 
                              onClick={() => handleUpdateStatus(event.id, 'cancelled')} 
                              className="hover:bg-white/5 rounded-xl font-bold py-3"
                            >
                              Cancel Milestone
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => handleDeleteEvent(event.id)} 
                              className="text-red-500 hover:bg-red-500/10 focus:text-red-400 rounded-xl font-bold py-3 cursor-pointer"
                            >
                              Delete Permanently
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Background elements */}
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#BE0000]/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute -left-20 -top-20 w-80 h-80 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
          </div>
        </div>

        <div className="space-y-10">
          <div className="bg-white/5 border-2 border-white/10 rounded-[2.5rem] p-8">
             <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-8 text-gray-500 ml-1">Forge Navigator</h3>
             <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-2xl text-white border-none w-full flex justify-center"
              classNames={{
                day_selected: "bg-[#BE0000] text-white hover:bg-[#BE0000] focus:bg-[#BE0000] rounded-2xl font-black shadow-lg shadow-[#BE0000]/30 scale-110",
                day_today: "bg-white/10 text-[#BE0000] rounded-2xl font-black",
                day: "h-12 w-12 p-0 font-bold aria-selected:opacity-100 hover:bg-white/10 rounded-2xl transition-all",
                head_cell: "text-gray-500 font-black text-[10px] uppercase w-12",
                month: "space-y-6 w-full",
                caption: "flex justify-between items-center mb-4 px-2",
                caption_label: "text-lg font-black uppercase tracking-widest",
                nav: "flex gap-1",
              }}
            />
          </div>

          <Card className="bg-gradient-to-br from-[#0D1B2A] to-[#16213E] border-2 border-white/10 rounded-[2.5rem] relative overflow-hidden group border-none shadow-2xl">
            <CardContent className="p-10">
              <div className="relative z-10">
                <div className="w-12 h-12 bg-[#BE0000]/20 rounded-2xl flex items-center justify-center mb-6">
                   <CalendarIcon className="w-6 h-6 text-[#BE0000]" />
                </div>
                <h3 className="text-2xl font-black mb-3 leading-tight">
                  Global Sync
                </h3>
                <p className="text-sm text-gray-400 mb-8 leading-relaxed">
                  Integrate your workflow with Google Calendar or Outlook for a unified forge experience.
                </p>
                <Button className="w-full bg-white text-black hover:bg-gray-200 rounded-[1.25rem] font-black text-sm h-14 shadow-xl">
                  Connect Workspace
                </Button>
              </div>
              <div className="absolute -right-20 -bottom-20 opacity-[0.03] group-hover:opacity-[0.07] group-hover:scale-110 transition-all duration-1000">
                <CalendarIcon className="w-80 h-80" />
              </div>
            </CardContent>
          </Card>

          <div className="bg-white/5 border-2 border-white/10 rounded-[2.5rem] p-10">
            <div className="flex items-center justify-between mb-8">
               <h3 className="text-xs font-black text-gray-500 uppercase tracking-[0.3em]">Efficiency</h3>
               <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-[#BE0000] animate-pulse" />
                  <span className="text-[10px] font-black text-[#BE0000] uppercase tracking-widest">Live Metrics</span>
               </div>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400 font-bold">Active Goals</span>
                <span className="text-xl font-black">{events.filter(e => e.status === 'scheduled').length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400 font-bold">Forged</span>
                <span className="text-xl font-black text-green-500">{events.filter(e => e.status === 'completed').length}</span>
              </div>
              
              <div className="pt-8 mt-4 border-t border-white/5">
                <div className="flex items-center gap-3 mb-4">
                   <div className="w-8 h-8 rounded-full bg-[#BE0000]/20 flex items-center justify-center font-black text-[#BE0000] text-[10px]">AF</div>
                   <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Proverb of the Day</p>
                </div>
                <p className="text-sm text-white font-medium leading-relaxed italic">
                  "Tomorrow belongs to the people who prepare for it today."
                </p>
                <p className="text-[10px] text-gray-600 font-black uppercase tracking-widest mt-3 text-right">
                   \\u2014 African Wisdom
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Schedule