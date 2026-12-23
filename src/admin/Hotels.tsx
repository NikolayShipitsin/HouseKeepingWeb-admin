import { useState, type FormEvent } from 'react'
import type { Company, Role } from '../api/types.ts'
import { usePlaceSwitch } from '../places/Places.tsx'
import { useActiveSession, useWorkplaces } from '../session/account.ts'
import { Button, Field, Icon, initials } from '../ui/ui.tsx'
import { Failure, Loaded } from './parts.tsx'
import { useAdminMutation, useHotels } from './queries.ts'
import { useText } from './text/text.ts'

export function Hotels() {
  const { a } = useText()
  const places = useWorkplaces()
  return (
    <>
      <header>
        <h1>{a.allHotels}</h1>
        <p className="sub">{a.hotelsSub}</p>
      </header>
      <Loaded query={places}>{(data) => <HotelCards places={data} />}</Loaded>
      <div className="split">
        <NewHotel onCreated={() => void places.refetch()} />
        <section className="card stack">
          <h2>{a.howTitle}</h2>
          <ol className="steps">{a.how.map((step) => <li key={step}>{step}</li>)}</ol>
        </section>
      </div>
    </>
  )
}

function HotelCards({ places }: { places: Company[] }) {
  const { a } = useText()
  const { companyId } = useActiveSession()
  const { data: hotels = [] } = useHotels()
  const change = usePlaceSwitch()

  return (
    <>
      <div className="hotels">
        {places.map((place) => {
          const stats = hotels.find((hotel) => hotel.id === place.company_id)
          const current = place.company_id === companyId
          return (
            <article key={place.company_id} className={`card stack ${current ? 'current' : ''}`}>
              <div className="row">
                <span className="avatar" aria-hidden="true">{initials(place.company_name)}</span>
                <h2 className="grow">{place.company_name}</h2>
              </div>
              <span className="muted">{stats && a.hotelStats(stats.units_count, stats.staff_count, stats.tasks_today)}</span>
              {current
                ? <span className="open-now"><Icon name="check" /> {a.openNow}</span>
                : (
                  <Button
                    className="button plain" busy={change.isPending && change.variables === place}
                    disabled={change.isPending} onClick={() => change.mutate(place)}
                  >
                    {a.openAdmin}
                  </Button>
                )}
            </article>
          )
        })}
      </div>
      <Failure error={change.error} />
    </>
  )
}

export function RoleTag({ role }: { role: Role }) {
  const { a } = useText()
  return <span className={`tag ${role === 'ADMIN' ? 'purple' : 'blue'}`}>{role === 'ADMIN' ? a.roleAdmin : a.roleMaid}</span>
}

function NewHotel({ onCreated }: { onCreated: () => void }) {
  const { a } = useText()
  const [name, setName] = useState('')
  const [checked, setChecked] = useState(false)
  const create = useAdminMutation((api, value: string) => api.createHotel(value), () => {
    setName('')
    setChecked(false)
    onCreated()
  })
  const submit = (event: FormEvent) => {
    event.preventDefault()
    setChecked(true)
    if (name.trim()) create.mutate(name.trim())
  }
  return (
    <form className="card stack" onSubmit={submit} noValidate>
      <h2>{a.newHotel}</h2>
      <Field
        label={a.name} value={name} maxLength={255} onChange={(event) => setName(event.target.value)}
        error={checked && !name.trim() ? a.errorEmpty : undefined}
      />
      <Failure error={create.error} />
      <Button type="submit" busy={create.isPending}>{a.createHotel}</Button>
      {create.data
        ? <p role="status" className="success">{a.hotelCreated(create.data.name)}</p>
        : <p className="muted">{a.newHotelHint}</p>}
    </form>
  )
}
