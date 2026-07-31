import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

export const EditUserDialog = ({
  isEditDialogOpen,
  handleEditDiaglog,
  selectedUser,
  setData,
  data,
}) => {
  const [firstname, setFirstname] = useState(selectedUser.firstname);
  const [lastname, setLastname] = useState(selectedUser.lastname);
  const [email, setEmail] = useState(selectedUser.email);
  const userId = selectedUser.id;
  const editUser = async () => {
    const resJSON = await fetch(`api/users/${userId}`, {
      method: "PUT",
      body: JSON.stringify({
        firstname: firstname,
        lastname: lastname,
        email: email,
      }),
    });
    setData([
      ...data,
      {
        firstname: firstname,
        lastname: lastname,
        email: email,
      },
    ]);
  };
  const a = () => {
    handleEditDiaglog();
  };
  return (
    <Dialog open={isEditDialogOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit user</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="firstname">Firstname</Label>
            <Input
              id="firstname"
              value={firstname}
              onChange={(e) => setFirstname(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="lastname">Lastname</Label>
            <Input
              id="lastname"
              value={lastname}
              onChange={(e) => setLastname(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" type="button" onClick={handleEditDiaglog}>
            Cancel
          </Button>
          <Button type="submit" onClick={editUser}>
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
