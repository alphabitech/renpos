import { useRestaurant } from '../../context/RestaurantContext.jsx'
import { Pencil, Plus, Landmark, ChevronDown, Check, Truck } from 'lucide-react'
import { DeliveryDialog } from '@c/delivery/DeliveryDialog.jsx'
import { useState, useEffect, useRef } from 'react'
import { useIsMobile } from '@c/order/hooks/useIsMobile'
import { RegisterPanel } from '@c/register/RegisterPanel.jsx'
import{ useRooms } from "@/context/RoomsContext.jsx"
import { useFloors } from '../../context/FloorsContext.jsx'
import {can, generalCustomAccess} from "@/router/permissions"
import { StaffMenu } from "@c/staff/StaffMenu.jsx"

export function RoomsBar() {
  const { editing, setEditing, ready, REN } = useRestaurant();
  const [registerOpen, setRegisterOpen] = useState(false);
  const [deliveryOpen, setDeliveryOpen] = useState(false);
  const {rooms, addRoom, currentRoom, setCurrentRoom} = useRooms();
  const {currentFloor} = useFloors()
  const isMobile = useIsMobile()

  if(!ready || !currentFloor) return ;

  // rooms as tabs in the Frappe style: the current one filled like a default button,
  // open orders as a badge set into its top-right corner
  const tab = (active) => `relative shrink-0 h-9 ${isMobile ? 'px-3' : 'px-4'} rounded-lg flex items-center gap-2 text-sm font-medium whitespace-nowrap transition-colors overflow-hidden ${
    active ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-accent'
  }`
  const renderRooms = () => {
    if (!rooms || rooms.length == 0) return (
      <div className="flex-1 flex items-center px-3 text-sm text-muted-foreground">
        {__("No rooms yet")}
      </div>
    )

    return (
      <div className="flex-1 min-w-0 flex items-center gap-1.5 px-2 overflow-x-auto scrollbar-none">
        {rooms.map((room) => {
          const active = currentRoom?.name === room.name
          return (
            <button key={room.name} onClick={() => setCurrentRoom(room)} className={`${tab(active)} ${room.orders_count > 0 ? 'pr-7' : ''}`}>
              <span className="truncate max-w-[180px]">{room.description}</span>
              {room.orders_count > 0 && (
                <span title={__("Open orders")}
                  className="absolute top-0 right-0 min-w-[20px] h-[17px] px-1.5 rounded-bl-md bg-amber-500 text-black font-bold flex items-center justify-center leading-none"
                  style={{ fontSize: 10.5 }}>
                  {room.orders_count}
                </span>
              )}
            </button>
          )
        })}
      </div>
    )
  }

  return (
    <div className="flex items-center gap-1 shrink-0 h-14 px-2 border-b border-border">
      {isMobile && <FloorPicker />}
      {!isMobile && generalCustomAccess() && REN?.access?.edit_floor !== 0 &&
        <button
          onClick={() => setEditing(!editing)}
          title={editing ? __("Done editing") : __("Edit the floor plan")}
          className={`shrink-0 w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
            editing ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-accent'
          }`}
        >
          <Pencil size={18} />
        </button>
      }
      {renderRooms()}
      {!editing && REN?.delivery?.phone_orders && (
        <button
          onClick={() => setDeliveryOpen(true)}
          title={__("New delivery order")}
          className={`shrink-0 h-9 ${isMobile ? 'w-9 justify-center' : 'px-3 gap-2'} rounded-lg bg-secondary text-secondary-foreground hover:bg-accent flex items-center transition-colors`}
        >
          <Truck size={18} />
          {!isMobile && <span className="text-sm font-medium">{__("Delivery")}</span>}
        </button>
      )}
      {deliveryOpen && <DeliveryDialog open onClose={() => setDeliveryOpen(false)} />}
      {!editing && REN?.pos_profile?.name && (REN?.access?.manage_register || REN?.access?.take_payments) && (
        <button
          onClick={() => setRegisterOpen(true)}
          title={__("Cash register")}
          className="shrink-0 w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
        >
          <Landmark size={18} />
        </button>
      )}
      {!editing && <StaffMenu access={REN?.access} posProfile={REN?.pos_profile?.name} restaurant={REN?.restaurant?.restaurant_name || REN?.restaurant?.name} />}
      {registerOpen && (
        <RegisterPanel posProfile={REN.pos_profile.name} onClose={() => setRegisterOpen(false)} />
      )}
      {editing && can("room.create") && (
        <button 
          title={__("Add a room")}
          className="shrink-0 w-9 h-9 rounded-lg border border-dashed border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
          onClick={addRoom}
        >
          <Plus size={20} />
        </button>
      )}
    </div>
  )
}

/** Phones: the floor is chosen here instead of the side rail. */
function FloorPicker() {
  const { floors, currentFloor, setCurrentFloor } = useFloors()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])

  if (!floors?.length) return null
  const multiple = floors.length > 1

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        onClick={() => multiple && setOpen(!open)}
        className="h-9 max-w-[130px] flex items-center gap-1 px-3 rounded-lg bg-secondary text-secondary-foreground text-sm font-semibold"
      >
        <span className="truncate">{currentFloor?.description}</span>
        {multiple && <ChevronDown size={15} className="shrink-0 text-muted-foreground" />}
      </button>
      {open && (
        <div className="absolute left-1 top-full mt-1 z-50 min-w-44 rounded-lg border border-border bg-popover text-popover-foreground shadow-xl py-1">
          {floors.map((f) => (
            <button
              key={f.name}
              onClick={() => { setCurrentFloor(f); setOpen(false) }}
              className="w-full flex items-center justify-between gap-3 px-3 py-2.5 text-sm hover:bg-accent text-left"
            >
              <span className="truncate">{f.description}</span>
              {currentFloor?.name === f.name && <Check size={15} />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
