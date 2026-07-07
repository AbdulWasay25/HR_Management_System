'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Upload, AlertTriangle } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { StatusBadge } from '@/components/status-badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

const clearanceItems = [
  { id: 'equip', label: 'Company equipment returned', desc: 'Laptop, access card, peripherals' },
  { id: 'dues', label: 'Financial dues cleared', desc: 'Advances, reimbursements settled' },
  { id: 'handover', label: 'Work handover complete', desc: 'Projects and documentation transferred' },
  { id: 'access', label: 'System access revoked', desc: 'Email, Slack, VPN, internal tools' },
]

export default function OffboardingPage() {
  const [checked, setChecked] = useState<string[]>(['equip', 'handover'])

  const allDone = checked.length === clearanceItems.length
  const status = allDone ? 'Completed' : 'In Progress'

  function toggle(id: string) {
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  function submit() {
    toast.success('Offboarding submitted', { description: 'The exit process has been recorded.' })
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Employee Offboarding"
        description="Manage resignations, clearances and exit interviews."
        action={<StatusBadge status={status} />}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          {/* Resignation */}
          <Card>
            <CardHeader>
              <CardTitle>Resignation Request</CardTitle>
              <CardDescription>Record the resignation details and last working day.</CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field>
                    <FieldLabel>Employee</FieldLabel>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select employee" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="noah">Noah Smith</SelectItem>
                          <SelectItem value="tom">Tom Becker</SelectItem>
                          <SelectItem value="lucia">Lucia Gomez</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="lwd">Last Working Date</FieldLabel>
                    <Input id="lwd" type="date" />
                  </Field>
                </div>
                <Field>
                  <FieldLabel>Resignation Letter</FieldLabel>
                  <label className="flex cursor-pointer items-center gap-3 rounded-lg border-2 border-dashed bg-muted/30 px-4 py-6 transition-colors hover:border-primary hover:bg-accent">
                    <Upload className="size-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">Upload resignation letter</p>
                      <p className="text-xs text-muted-foreground">PDF or DOCX up to 10MB</p>
                    </div>
                    <input type="file" className="hidden" />
                  </label>
                </Field>
              </FieldGroup>
            </CardContent>
          </Card>

          {/* Exit interview */}
          <Card>
            <CardHeader>
              <CardTitle>Exit Interview</CardTitle>
              <CardDescription>Capture feedback gathered during the exit interview.</CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="idate">Interview Date</FieldLabel>
                  <Input id="idate" type="date" className="sm:max-w-xs" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="notes">Interview Notes</FieldLabel>
                  <Textarea id="notes" rows={5} placeholder="Summary of the exit conversation, reasons for leaving, and feedback..." />
                </Field>
              </FieldGroup>
            </CardContent>
          </Card>
        </div>

        {/* Clearance checklist */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Clearance Checklist</CardTitle>
            <CardDescription>
              {checked.length} of {clearanceItems.length} completed
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {clearanceItems.map((item) => (
              <label
                key={item.id}
                className="flex cursor-pointer items-start gap-3 rounded-md border bg-card p-3"
              >
                <Checkbox
                  checked={checked.includes(item.id)}
                  onCheckedChange={() => toggle(item.id)}
                  className="mt-0.5"
                />
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              </label>
            ))}

            <Dialog>
              <DialogTrigger
                render={
                  <Button className="mt-2 w-full bg-destructive text-destructive-foreground hover:bg-destructive/90">
                    Submit Offboarding
                  </Button>
                }
              />
              <DialogContent className="sm:max-w-[480px]">
                <DialogHeader>
                  <div className="mb-2 flex size-11 items-center justify-center rounded-full bg-destructive/10">
                    <AlertTriangle className="size-5 text-destructive" />
                  </div>
                  <DialogTitle>Confirm offboarding</DialogTitle>
                  <DialogDescription>
                    This will finalize the exit process for the selected employee and revoke their
                    access. This action cannot be undone.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose render={<Button variant="outline">Cancel</Button>} />
                  <DialogClose
                    render={
                      <Button
                        onClick={submit}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      >
                        Confirm & Submit
                      </Button>
                    }
                  />
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
