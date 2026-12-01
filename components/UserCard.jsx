"use client";
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Link from "next/link";
import { useRouter } from "next/navigation";
import UpdateUserDialog from "./UpdateUserDialog";
const UserCard = ({users}) => {
  const {_id} = users;
 const router = useRouter();

  const handleDeleteUser = async(id) => {
    console.log("delete user", _id);
    const res = await fetch(`http://localhost:5000/users/${id}`, {
      method: "DELETE",
    });

const afterDelete = await res.json();
console.log('after delete', afterDelete);
if(afterDelete.deletedCount> 0){
  console.log("user Deleted succesfully");
 router.refresh();
}

  }
    return (
       <Card className="relative mx-auto w-full max-w-sm pt-0">
      <CardHeader>
        <CardAction>
            <h2>KONO ACTION NAI ONLY SATISFACTION</h2>
        </CardAction>
        <CardTitle>{users.name}</CardTitle>
        <CardDescription>
         {users.email}
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Link href={`/users/${users._id}`}>
         <Button className="w-full">View Details</Button>
         </Link>
        <UpdateUserDialog users={users}/>
       <Button onClick={() => handleDeleteUser(_id)} variant = "destructive">Delete</Button>
          </CardFooter>
       </Card>
    );
};

export default UserCard;