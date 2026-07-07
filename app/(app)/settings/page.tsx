'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Building2, Plane, CalendarClock, Wallet, ShieldCheck, Bell, Save } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { ToggleRow } from '@/components/settings/toggle-row'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const roles = [
  { name: 'Administrator', description: 'Full access to every module and setting.', members: 2, tone: 'bg-[#dc2626]/10 text-[#dc2626]' },
  { name: 'HR Manager', description: 'Manage employees, leaves, payroll and reports.', members: 4, tone: 'bg-[#2563eb]/10 text-[#2563eb]' },
  { name: 'Department Manager', description: 'Approve leaves and view team data.', members: 6, tone: 'bg-[#0891b2]/10 text-[#0891b2]' },
  { name: 'Employee', description: 'View own profile, payslips and request leave.', members: 42, tone: 'bg-[#16a34a]/10 text-[#16a34a]' },
]

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({
    leaveRequests: true,
    payrollRun: true,
    birthdays: false,
    attendanceAlerts: true,
    weeklyDigest: true,
  })
  const [policy, setPolicy] = useState({
    carryOver: true,
    requireApproval: true,
    allowNegative: false,
    overtime: true,
    selfService: true,
  })

  function handleSave(section: string) {
    toast.success(`${section} settings saved`)
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Settings"
        description="Configure your organization's HR policies, payroll and access controls."
      />

      <Tabs defaultValue="company" className="gap-6">
        <TabsList className="flex h-auto flex-wrap justify-start gap-1">
          <TabsTrigger value="company">
            <Building2 data-icon="inline-start" />
            Company
          </TabsTrigger>
          <TabsTrigger value="leave">
            <Plane data-icon="inline-start" />
            Leave Policy
          </TabsTrigger>
          <TabsTrigger value="attendance">
            <CalendarClock data-icon="inline-start" />
            Attendance
          </TabsTrigger>
          <TabsTrigger value="payroll">
            <Wallet data-icon="inline-start" />
            Payroll
          </TabsTrigger>
          <TabsTrigger value="roles">
            <ShieldCheck data-icon="inline-start" />
            Roles &amp; Access
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell data-icon="inline-start" />
            Notifications
          </TabsTrigger>
        </TabsList>

        {/* Company profile */}
        <TabsContent value="company">
          <Card>
            <CardHeader>
              <CardTitle>Company profile</CardTitle>
              <CardDescription>Basic information used across the HR system.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="company-name">Company name</Label>
                  <Input id="company-name" defaultValue="HRFlow Inc." />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="legal-name">Legal name</Label>
                  <Input id="legal-name" defaultValue="HRFlow Incorporated" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="contact-email">Contact email</Label>
                  <Input id="contact-email" type="email" defaultValue="people@hrflow.io" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" defaultValue="+1 (555) 200-1942" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select defaultValue="Pacific (PST/PDT)">
                    <SelectTrigger id="timezone">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pacific (PST/PDT)">Pacific (PST/PDT)</SelectItem>
                      <SelectItem value="Eastern (EST/EDT)">Eastern (EST/EDT)</SelectItem>
                      <SelectItem value="London (GMT/BST)">London (GMT/BST)</SelectItem>
                      <SelectItem value="Central Europe (CET)">Central Europe (CET)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="currency">Default currency</Label>
                  <Select defaultValue="USD ($)">
                    <SelectTrigger id="currency">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD ($)">USD ($)</SelectItem>
                      <SelectItem value="EUR (€)">EUR (€)</SelectItem>
                      <SelectItem value="GBP (£)">GBP (£)</SelectItem>
                      <SelectItem value="INR (₹)">INR (₹)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="address">Headquarters address</Label>
                <Input id="address" defaultValue="500 Market Street, San Francisco, CA 94105" />
              </div>
              <div className="flex justify-end">
                <Button onClick={() => handleSave('Company')}>
                  <Save data-icon="inline-start" />
                  Save changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Leave policy */}
        <TabsContent value="leave">
          <Card>
            <CardHeader>
              <CardTitle>Leave policy</CardTitle>
              <CardDescription>Set default annual entitlements and approval rules.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="annual">Annual leave (days)</Label>
                  <Input id="annual" type="number" defaultValue={20} />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="sick">Sick leave (days)</Label>
                  <Input id="sick" type="number" defaultValue={10} />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="personal">Personal leave (days)</Label>
                  <Input id="personal" type="number" defaultValue={5} />
                </div>
              </div>
              <Separator />
              <div className="flex flex-col divide-y">
                <ToggleRow
                  title="Allow carry-over"
                  description="Unused annual leave rolls over to the next year."
                  checked={policy.carryOver}
                  onCheckedChange={(v) => setPolicy((p) => ({ ...p, carryOver: v }))}
                />
                <ToggleRow
                  title="Require manager approval"
                  description="Leave requests must be approved before they are confirmed."
                  checked={policy.requireApproval}
                  onCheckedChange={(v) => setPolicy((p) => ({ ...p, requireApproval: v }))}
                />
                <ToggleRow
                  title="Allow negative balance"
                  description="Employees can request leave beyond their available balance."
                  checked={policy.allowNegative}
                  onCheckedChange={(v) => setPolicy((p) => ({ ...p, allowNegative: v }))}
                />
              </div>
              <div className="flex justify-end">
                <Button onClick={() => handleSave('Leave policy')}>
                  <Save data-icon="inline-start" />
                  Save changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Attendance */}
        <TabsContent value="attendance">
          <Card>
            <CardHeader>
              <CardTitle>Working hours &amp; attendance</CardTitle>
              <CardDescription>Define the standard work schedule and tracking rules.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="start-time">Work start</Label>
                  <Input id="start-time" type="time" defaultValue="09:00" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="end-time">Work end</Label>
                  <Input id="end-time" type="time" defaultValue="17:30" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="grace">Late grace (minutes)</Label>
                  <Input id="grace" type="number" defaultValue={15} />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="workweek">Working days</Label>
                  <Select defaultValue="Monday – Friday">
                    <SelectTrigger id="workweek">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Monday – Friday">Monday – Friday</SelectItem>
                      <SelectItem value="Monday – Saturday">Monday – Saturday</SelectItem>
                      <SelectItem value="Sunday – Thursday">Sunday – Thursday</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="break">Break (minutes)</Label>
                  <Input id="break" type="number" defaultValue={60} />
                </div>
              </div>
              <Separator />
              <div className="flex flex-col divide-y">
                <ToggleRow
                  title="Track overtime"
                  description="Record hours worked beyond the standard schedule."
                  checked={policy.overtime}
                  onCheckedChange={(v) => setPolicy((p) => ({ ...p, overtime: v }))}
                />
                <ToggleRow
                  title="Employee self check-in"
                  description="Let employees clock in and out from their dashboard."
                  checked={policy.selfService}
                  onCheckedChange={(v) => setPolicy((p) => ({ ...p, selfService: v }))}
                />
              </div>
              <div className="flex justify-end">
                <Button onClick={() => handleSave('Attendance')}>
                  <Save data-icon="inline-start" />
                  Save changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payroll */}
        <TabsContent value="payroll">
          <Card>
            <CardHeader>
              <CardTitle>Payroll settings</CardTitle>
              <CardDescription>Control pay cycles and default statutory deductions.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="cycle">Pay cycle</Label>
                  <Select defaultValue="Monthly">
                    <SelectTrigger id="cycle">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Monthly">Monthly</SelectItem>
                      <SelectItem value="Bi-weekly">Bi-weekly</SelectItem>
                      <SelectItem value="Weekly">Weekly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="payday">Pay day (day of month)</Label>
                  <Input id="payday" type="number" defaultValue={28} />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="tax">Income tax rate (%)</Label>
                  <Input id="tax" type="number" defaultValue={18} />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="social">Social security (%)</Label>
                  <Input id="social" type="number" defaultValue={6} />
                </div>
              </div>
              <div className="flex justify-end">
                <Button onClick={() => handleSave('Payroll')}>
                  <Save data-icon="inline-start" />
                  Save changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Roles & access */}
        <TabsContent value="roles">
          <Card>
            <CardHeader>
              <CardTitle>Roles &amp; access</CardTitle>
              <CardDescription>Manage what each role can see and do in the system.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {roles.map((role) => (
                <div
                  key={role.name}
                  className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold">{role.name}</span>
                      <Badge className={`border-0 text-[10px] ${role.tone}`}>
                        {role.members} {role.members === 1 ? 'member' : 'members'}
                      </Badge>
                    </div>
                    <span className="text-xs text-muted-foreground">{role.description}</span>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => handleSave(`${role.name} role`)}>
                    Edit permissions
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Choose which HR events trigger alerts.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-1">
              <div className="flex flex-col divide-y">
                <ToggleRow
                  title="Leave requests"
                  description="Notify managers when a leave request is submitted."
                  checked={notifications.leaveRequests}
                  onCheckedChange={(v) => setNotifications((n) => ({ ...n, leaveRequests: v }))}
                />
                <ToggleRow
                  title="Payroll run"
                  description="Alert when a payroll cycle is processed."
                  checked={notifications.payrollRun}
                  onCheckedChange={(v) => setNotifications((n) => ({ ...n, payrollRun: v }))}
                />
                <ToggleRow
                  title="Birthdays & anniversaries"
                  description="Daily reminders for upcoming team celebrations."
                  checked={notifications.birthdays}
                  onCheckedChange={(v) => setNotifications((n) => ({ ...n, birthdays: v }))}
                />
                <ToggleRow
                  title="Attendance alerts"
                  description="Flag late check-ins and unplanned absences."
                  checked={notifications.attendanceAlerts}
                  onCheckedChange={(v) => setNotifications((n) => ({ ...n, attendanceAlerts: v }))}
                />
                <ToggleRow
                  title="Weekly digest"
                  description="A summary of HR activity sent every Monday."
                  checked={notifications.weeklyDigest}
                  onCheckedChange={(v) => setNotifications((n) => ({ ...n, weeklyDigest: v }))}
                />
              </div>
              <div className="flex justify-end pt-2">
                <Button onClick={() => handleSave('Notification')}>
                  <Save data-icon="inline-start" />
                  Save changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
