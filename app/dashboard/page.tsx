import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const stats = [
  {
    title: "Today's Appointments",
    value: "24",
    description: "6 upcoming this afternoon",
  },
  {
    title: "Active Customers",
    value: "312",
    description: "+18 new this month",
  },
  {
    title: "Services Offered",
    value: "16",
    description: "Hair, skin & styling packages",
  },
  {
    title: "Monthly Revenue",
    value: "$8,450",
    description: "+12% compared to last month",
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Neo Salon Overview
        </h1>
        <p className="text-sm text-muted-foreground">
          Monitor appointments, customers, and daily salon operations.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader>
              <CardDescription>{stat.title}</CardDescription>
              <CardTitle className="text-2xl">{stat.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Appointments</CardTitle>
            <CardDescription>
              Latest bookings scheduled for today
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Connect your appointments API to display live booking details.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Staff & Services</CardTitle>
            <CardDescription>
              Quick summary of active stylists and services
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Manage stylists, service pricing, and availability from the
              sidebar.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
