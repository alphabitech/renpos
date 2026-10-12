import { FloorObject } from './FloorObject'
import { useRestaurant } from '@/context/RestaurantContext.jsx'
import { useState } from 'react';
import { getUrlParam, setUrlParams } from '@/utils/urlState';
import {OrderManager} from "@c/order/OrderManager.jsx"
import { ActionButton } from '@c/ui/ActionButton.jsx'

import { Settings, Trash2, Square, Circle, Users, Utensils, Clock, Receipt } from 'lucide-react'
import { can } from '@/router/permissions';


/**
 * variant "plan": the object on the floor plan (drag / resize while editing).
 * variant "card": a card of the table list (phones, or the list view).
 */
export function Table({ table, onSelect, variant = "plan" }) {
  // reopened after a reload when the URL says this table was open (?table=…)
  const [orderOpen, setOrderOpenState] = useState(() => getUrlParam('table') === table.name);
  const setOrderOpen = (open) => {
    setOrderOpenState(open);
    setUrlParams({ table: open ? table.name : null, station: null, ...(open ? {} : { order: null }) });
  };
  const { editing, callMethod, REN } = useRestaurant()

  const handleSelect = async (e) => {
    editing && onSelect?.(e)
    if(!REN) return;

    if(!editing){
      if (REN.pos_profile == null) {
        frappe.throw(__("POS Profile is required to use Point-of-Sale"));
        return;
      }

      // Taking orders doesn't need a cash register: each cashier opens
      // their own register when charging (see PaymentPanel).
      setOrderOpen(true);
    }
  }

  const handleTableEdit = () => {
    MetaForm.edit('Ren Table', table.name, {
      fields: ['name', 'color', 'shape', 'no_of_seats', 'minimum_seating', 'description']
    });
  }

  const handleTableDelete = () => {
    callMethod("Ren Table", table.name, "delete")
  }

  return (
    <>
      <OrderManager
        table={table}
        open={orderOpen}
        onClose={() => setOrderOpen(false)}
        posProfile={REN.pos_profile?.name}
      />
    {variant === "card" ? <TableCard table={table} onOpen={handleSelect} /> :
    <FloorObject
      data={table}
      doctype="Ren Table"
      defaultColor="#22c55e"
      onSelect={handleSelect}
      appearance={(data, color) => tableLook(tableState(data), color)}
      renderOverlay={(data) => {
        if (tableState(data) !== "reserved") return null
        // held for an upcoming reservation: when and for whom
        return (
          <div className="absolute inset-x-0 top-1 flex justify-center pointer-events-none z-20">
            <div className="rounded-md text-white px-1.5 py-0.5 font-bold leading-tight text-center max-w-[92%]"
              style={{ fontSize: 11, backgroundColor: STATE_STYLE.reserved.dot }}>
              <div className="flex items-center justify-center gap-1"><Clock size={11} />{data.reservation.time}</div>
              <div className="truncate font-semibold">{data.reservation.guest} · {data.reservation.party_size}</div>
            </div>
          </div>
        )
      }}
      renderBadges={(data, editing) => {
        const state = tableState(data)
        return (
        <>
          {data.no_of_seats && (
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 bg-black/35 text-white flex items-center gap-1 h-[22px] px-2 rounded-md z-20 opacity-80"
              style={{ fontSize: 12.5 }}>
              <Users size={13} />
              {data.no_of_seats}
            </div>
          )}
          {!editing && (state === "seated" || state === "bill") && (
            <div className={`absolute top-1 left-1/2 -translate-x-1/2 flex items-center gap-1 h-[22px] px-2 rounded-full font-bold z-20 shadow-md whitespace-nowrap ${
              state === "bill" ? "text-white" : "text-black"}`}
              style={{ fontSize: 12, backgroundColor: STATE_STYLE[state].dot }}
              title={state === "bill" ? __("The bill was printed: waiting to pay") : __("Open orders")}>
              {state === "bill" ? <><Receipt size={13} />{__("Bill")}</> : <><Utensils size={12} />{data.orders_count}</>}
            </div>
          )}
        </>
      )}}
      actions={({ toggleShape, data }) => (
        <>
        {can("table.write") ?
          <ActionButton
            variant="secondary"
            icon={Settings}
            onClick={handleTableEdit}
            className="rounded-none"
          /> : <></>}
        
        {can("table.delete") ?
          <ActionButton
            variant="secondary"
            icon={Trash2}
            confirm
            onClick={handleTableDelete}
            className="rounded-none"
          /> : <></>}
          {can("table.write") ?
          <ActionButton
            variant="secondary"
            icon={data.shape === 'Round' ? Square : Circle}
            onClick={(e) => { e.stopPropagation(); toggleShape() }}
            className="rounded-none"
          /> : <></>}
        </>
      )}
      />}
    </>
  )
}

// a table's state; its own (configurable) color stays the base, the state is drawn on top of it
export function tableState(t) {
  if (t.orders_count > 0) return t.bill_requested ? "bill" : "seated"
  if (t.reservation) return "reserved"
  return "free"
}

export const STATE_STYLE = {
  free:     { label: "Free",     dot: "#22c55e" },
  seated:   { label: "Seated",   dot: "#f59e0b" },
  reserved: { label: "Reserved", dot: "#0ea5e9" },
  bill:     { label: "Bill",     dot: "#f43f5e" },
}

const ring = (c) => `0 0 0 3px var(--background), 0 0 0 5.5px ${c}`

/** How a table looks on the plan: free and reserved ones are outlined in their color, busy ones filled. */
export function tableLook(state, color) {
  const outlined = {
    backgroundColor: `color-mix(in srgb, ${color} 16%, transparent)`,
    border: `2px solid color-mix(in srgb, ${color} 80%, transparent)`,
  }
  const label = { color: `color-mix(in srgb, ${color} 45%, var(--foreground))`, opacity: 0.9 }
  switch (state) {
    case "free": return { style: outlined, labelStyle: label }
    case "reserved": return {
      style: { ...outlined, outline: `2px dashed ${STATE_STYLE.reserved.dot}`, outlineOffset: 4 },
      labelStyle: { ...label, opacity: 0.35 },
    }
    // waiting to pay: the ring plus a slow pulse around it (ren-attn, index.css)
    case "bill": return { style: { boxShadow: ring(STATE_STYLE.bill.dot) }, className: "ren-attn" }
    default: return { style: { boxShadow: ring(STATE_STYLE.seated.dot) } }
  }
}

function TableCard({ table: t, onOpen }) {
  const state = tableState(t)
  const st = STATE_STYLE[state]
  return (
    <button
      onClick={onOpen}
      className="relative flex flex-col justify-between gap-2 min-h-[104px] rounded-xl border border-border bg-card p-3 text-left
        hover:bg-accent/60 active:scale-[0.98] transition select-none overflow-hidden"
    >
      <span className="absolute left-0 top-0 bottom-0 w-1.5" style={{ backgroundColor: t.color || "#22c55e" }} />
      <div className="flex items-start justify-between gap-2 pl-1">
        <span className="text-2xl font-semibold leading-none truncate">{t.description}</span>
        <span className="shrink-0 flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold"
          style={{ backgroundColor: `color-mix(in srgb, ${st.dot} 20%, transparent)` }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: st.dot }} />
          {__(st.label)}
        </span>
      </div>
      <div className="pl-1 flex flex-col gap-1 text-xs text-muted-foreground">
        {state === "reserved" && t.reservation && (
          <span className="flex items-center gap-1 text-sky-400 font-medium truncate">
            <Clock size={12} /> {t.reservation.time} · {t.reservation.guest} · {t.reservation.party_size}
          </span>
        )}
        {t.orders_count > 0 && t.customer && <span className="truncate">{t.customer}</span>}
        <span className="flex items-center gap-3">
          {t.no_of_seats ? <span className="flex items-center gap-1"><Users size={13} />{t.no_of_seats}</span> : null}
          {t.orders_count > 0 && <span className="flex items-center gap-1 text-foreground"><Utensils size={13} />{t.orders_count}</span>}
        </span>
      </div>
    </button>
  )
}