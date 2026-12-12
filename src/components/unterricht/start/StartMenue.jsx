import React from 'react';
import { MoreHorizontal } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

export function Menue({ children }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button onClick={(e) => e.stopPropagation()} title="Mehr" className="rounded-md p-1 text-muted-foreground hover:bg-black/5 hover:text-foreground"><MoreHorizontal className="h-4 w-4" /></button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-56 p-1" onClick={(e) => e.stopPropagation()}>{children}</PopoverContent>
    </Popover>
  );
}

export function MenuePunkt({ icon: Icon, onClick, children }) {
  return <button onClick={onClick} className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-sm hover:bg-muted"><Icon className="h-4 w-4 text-muted-foreground" />{children}</button>;
}

export default Menue;