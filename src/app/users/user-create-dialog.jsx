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
import { useRef } from "react";

export const UserCreateDialog = ({ open, onClose, setData, data }) => {
  const firstnameRef = useRef(null);
  const lastnameRef = useRef(null);
  const emailRef = useRef(null);

  const addNewUser = async () => {
    const newUser = {
      email: emailRef.current.value,
      firstname: firstnameRef.current.value,
      imageUrl: "http://dummyimage.com/117x116.png/cc0000/ffffff",
      lastname: lastnameRef.current.value,
    };
    try {
      const resJSON = await fetch("/api/users", {
        method: "POST",
        body: JSON.stringify(newUser),
      });
      const res = await resJSON.json();
      console.log(res);
      setData([...data, newUser]);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create user</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="firstname">Firstname</Label>
            <Input id="firstname" ref={firstnameRef} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="lastname">Lastname</Label>
            <Input id="lastname" ref={lastnameRef} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" ref={emailRef} />
          </div>
        </div>
        <DialogFooter>
          <Button
            onClick={() => onClose(false)}
            variant="outline"
            type="button"
          >
            Cancel
          </Button>
          <Button type="submit" onClick={addNewUser}>
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
