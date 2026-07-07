'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import {
  Check,
  UserPlus,
  Upload,
  IdCard,
  Building2,
  KeyRound,
  FileText,
  CheckCircle2,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { PageHeader } from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Switch } from '@/components/ui/switch'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const steps = [
  { id: 1, label: 'Add Employee', icon: UserPlus },
  { id: 2, label: 'Documents', icon: Upload },
  { id: 3, label: 'Employee ID', icon: IdCard },
  { id: 4, label: 'Department & Role', icon: Building2 },
  { id: 5, label: 'Provide Access', icon: KeyRound },
]

const documents = ['National ID', 'Offer Letter', 'Resume / CV', 'Tax Form']

const accessToggles = [
  { id: 'email', label: 'Company Email Account' },
  { id: 'slack', label: 'Slack Workspace' },
  { id: 'hr', label: 'HR Self-Service Portal' },
  { id: 'vpn', label: 'VPN & Network Access' },
]

const devices = ['Laptop (MacBook Pro)', 'Monitor', 'Headset', 'Access Card', 'Mobile Phone']

export default function OnboardingPage() {
  const [step, setStep] = useState(1)
  const [empId, setEmpId] = useState('')
  const [access, setAccess] = useState<Record<string, boolean>>({ email: true, slack: true, hr: true, vpn: false })
  const [checkedDevices, setCheckedDevices] = useState<string[]>(['Laptop (MacBook Pro)', 'Access Card'])
  const [uploaded, setUploaded] = useState<string[]>(['National ID', 'Offer Letter'])

  function generateId() {
    setEmpId(`EMP-${Math.floor(1000 + Math.random() * 9000)}`)
    toast.success('Employee ID generated')
  }

  function complete() {
    toast.success('Onboarding completed', { description: 'The new employee has been added to your organization.' })
    setStep(1)
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Employee Onboarding" description="Add a new team member in five guided steps." />

      {/* Progress bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center">
            {steps.map((s, i) => {
              const done = step > s.id
              const active = step === s.id
              return (
                <div key={s.id} className="flex flex-1 items-center last:flex-none">
                  <div className="flex flex-col items-center gap-2">
                    <div
                      className={cn(
                        'flex size-10 items-center justify-center rounded-full border-2 transition-colors',
                        done && 'border-success bg-success text-success-foreground',
                        active && 'border-primary bg-primary text-primary-foreground',
                        !done && !active && 'border-border bg-card text-muted-foreground',
                      )}
                    >
                      {done ? <Check className="size-5" /> : <s.icon className="size-5" />}
                    </div>
                    <span className={cn('hidden text-center text-xs font-medium sm:block', active ? 'text-foreground' : 'text-muted-foreground')}>
                      {s.label}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className={cn('mx-2 h-0.5 flex-1 rounded-full', step > s.id ? 'bg-success' : 'bg-border')} />
                  )}
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{`Step ${step}: ${steps[step - 1].label}`}</CardTitle>
          <CardDescription>
            {step === 1 && 'Enter the basic personal details of the new employee.'}
            {step === 2 && 'Upload the required onboarding documents.'}
            {step === 3 && 'Generate or assign a unique employee identifier.'}
            {step === 4 && 'Place the employee within your org structure.'}
            {step === 5 && 'Set up accounts, system access and equipment.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {step === 1 && (
            <FieldGroup>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="fn">Full Name</FieldLabel>
                  <Input id="fn" placeholder="Jane Doe" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="em">Email Address</FieldLabel>
                  <Input id="em" type="email" placeholder="jane@hrflow.io" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="ph">Phone Number</FieldLabel>
                  <Input id="ph" placeholder="+1 555 010 1234" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="dob">Date of Birth</FieldLabel>
                  <Input id="dob" type="date" />
                </Field>
                <Field>
                  <FieldLabel>Gender</FieldLabel>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                        <SelectItem value="na">Prefer not to say</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
              </div>
            </FieldGroup>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-4">
              <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border bg-muted/30 px-6 py-12 text-center transition-colors hover:border-primary hover:bg-accent">
                <Upload className="size-8 text-muted-foreground" />
                <p className="text-sm font-medium">Drag and drop files here</p>
                <p className="text-xs text-muted-foreground">or click to browse · PDF, JPG, PNG up to 10MB</p>
                <input type="file" className="hidden" />
              </label>
              <div className="flex flex-col gap-2">
                {documents.map((doc) => {
                  const isUp = uploaded.includes(doc)
                  return (
                    <div key={doc} className="flex items-center gap-3 rounded-md border bg-card px-3 py-2.5">
                      <FileText className="size-4 text-muted-foreground" />
                      <span className="flex-1 text-sm">{doc}</span>
                      {isUp ? (
                        <span className="flex items-center gap-1 text-xs font-medium text-success">
                          <CheckCircle2 className="size-3.5" /> Uploaded
                        </span>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setUploaded((u) => [...u, doc])
                            toast.success(`${doc} uploaded`)
                          }}
                        >
                          Upload
                        </Button>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex max-w-md flex-col gap-4">
              <Field>
                <FieldLabel htmlFor="empid">Employee ID</FieldLabel>
                <div className="flex gap-2">
                  <Input id="empid" value={empId} onChange={(e) => setEmpId(e.target.value)} placeholder="EMP-0000" />
                  <Button variant="outline" onClick={generateId}>
                    Auto-generate
                  </Button>
                </div>
              </Field>
              <p className="text-xs text-muted-foreground">
                IDs follow the format EMP-XXXX. You can edit the value after generating.
              </p>
            </div>
          )}

          {step === 4 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel>Department</FieldLabel>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="eng">Engineering</SelectItem>
                      <SelectItem value="design">Design</SelectItem>
                      <SelectItem value="marketing">Marketing</SelectItem>
                      <SelectItem value="sales">Sales</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel>Team</FieldLabel>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select team" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="platform">Platform</SelectItem>
                      <SelectItem value="mobile">Mobile</SelectItem>
                      <SelectItem value="growth">Growth</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel>Reporting Manager</FieldLabel>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select manager" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="sarah">Sarah Chen</SelectItem>
                      <SelectItem value="marcus">Marcus Reid</SelectItem>
                      <SelectItem value="david">David Okafor</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel htmlFor="role">Role / Title</FieldLabel>
                <Input id="role" placeholder="Software Engineer" />
              </Field>
            </div>
          )}

          {step === 5 && (
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="flex flex-col gap-3">
                <h3 className="text-sm font-semibold">System Access</h3>
                {accessToggles.map((t) => (
                  <div key={t.id} className="flex items-center justify-between rounded-md border bg-card px-3 py-2.5">
                    <span className="text-sm">{t.label}</span>
                    <Switch
                      checked={access[t.id]}
                      onCheckedChange={(v) => setAccess((a) => ({ ...a, [t.id]: v }))}
                    />
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-sm font-semibold">Device Assignment</h3>
                {devices.map((d) => (
                  <label key={d} className="flex cursor-pointer items-center gap-3 rounded-md border bg-card px-3 py-2.5">
                    <Checkbox
                      checked={checkedDevices.includes(d)}
                      onCheckedChange={(v) =>
                        setCheckedDevices((prev) => (v ? [...prev, d] : prev.filter((x) => x !== d)))
                      }
                    />
                    <span className="text-sm">{d}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex items-center justify-between border-t pt-6">
            <Button variant="outline" disabled={step === 1} onClick={() => setStep((s) => s - 1)}>
              Back
            </Button>
            {step < 5 ? (
              <Button onClick={() => setStep((s) => s + 1)}>Next</Button>
            ) : (
              <Button
                onClick={complete}
                className="bg-success text-success-foreground hover:bg-success/90"
              >
                <Check data-icon="inline-start" />
                Complete Onboarding
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
