import SellerLayout from "./layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/lib/auth";

export default function SellerSettings() {
  const { user } = useAuth();

  return (
    <SellerLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold font-heading">Store Settings</h1>
          <p className="text-muted-foreground">Manage your store profile and preferences.</p>
        </div>

        <div className="grid gap-6 max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle>Store Profile</CardTitle>
              <CardDescription>This information will be displayed on your store page.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Store Name</Label>
                <Input defaultValue={user?.storeName || "My Store"} />
              </div>
              <div className="space-y-2">
                <Label>Contact Email</Label>
                <Input defaultValue={user?.email} disabled />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Input placeholder="Tell us about your store..." />
              </div>
              <Button>Save Changes</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment Settings</CardTitle>
              <CardDescription>Configure how you get paid.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="space-y-2">
                 <Label>Bank Name</Label>
                 <Input placeholder="e.g. Chase" />
               </div>
               <div className="space-y-2">
                 <Label>Account Number</Label>
                 <Input placeholder="**** **** **** 1234" />
               </div>
               <Button variant="outline">Update Banking Info</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </SellerLayout>
  );
}
