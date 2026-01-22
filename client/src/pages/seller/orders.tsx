import SellerLayout from "./layout";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

const MOCK_ORDERS = [
  { id: "ord_5432", customer: "Alex Buyer", date: "2024-03-15", amount: 150.00, status: "pending", items: 2 },
  { id: "ord_5431", customer: "Sarah Smith", date: "2024-03-14", amount: 45.00, status: "shipped", items: 1 },
  { id: "ord_5430", customer: "John Doe", date: "2024-03-14", amount: 299.99, status: "completed", items: 3 },
  { id: "ord_5429", customer: "Mike Ross", date: "2024-03-13", amount: 89.50, status: "completed", items: 1 },
  { id: "ord_5428", customer: "Rachel Green", date: "2024-03-12", amount: 120.00, status: "cancelled", items: 4 },
];

export default function SellerOrders() {
  return (
    <SellerLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold font-heading">Orders</h1>
          <p className="text-muted-foreground">Manage your incoming orders and shipments.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_ORDERS.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>{order.customer}</TableCell>
                    <TableCell>{order.date}</TableCell>
                    <TableCell>${order.amount.toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge variant={
                        order.status === 'completed' ? 'default' : 
                        order.status === 'shipped' ? 'secondary' :
                        order.status === 'cancelled' ? 'destructive' : 'outline'
                      }>
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </SellerLayout>
  );
}
