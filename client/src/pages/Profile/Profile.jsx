import { useContext, useState } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import { RiCustomerService2Fill, RiFileUserLine, RiGameFill, RiPencilLine, RiPhoneFill } from "react-icons/ri";
import { Button } from "../../components/ui/Button";
import ProfileOptionCard from "../../components/cards/ProfileOptionCard";
import UserProfileCard from "../../components/cards/UserProfileCard";

const Profile = () => {

  const {user, loading} = useContext(AuthContext)
  console.log(user? user.img :"")
  return (
    <section>
      <div className=" w-full grid grid-cols-1 md:grid-cols-3 gap-3 ">
       <div className="h-120 col-span-1 w-full"> 
        <UserProfileCard 
        name={user?.username}
        img={user?.img}
        email={user?.email}
        wallet={user?.wallet}
        rank={user?.rank}
        follower={user?.follower}
        following={user?.following}
        />
        </div>
       
       <div className="h-120 overflow-auto col-span-1 md:col-span-2 p-1 "> <div className="grid-card gap-5  grid grid-cols-1 bg-primary/10 lg:grid-cols-2 p-3 rounded-lg">
         <ProfileOptionCard icon={<RiGameFill/>}
         text={"See the matches you joined "}
         btnText={"My Matches"}
         pageLink={user ? '/my-matches' : "/login"}
         />
         <ProfileOptionCard icon={<RiPencilLine/>}
         text={"Edit your profile "}
         btnText={"Edit Profile"}
         pageLink={user ? '/edit-profile' : "/login"}
         />
         <ProfileOptionCard icon={<RiCustomerService2Fill/>}
         text={"Contact to our support team  "}
         btnText={"Contact us"}
         pageLink={user ? '/contact-us' : "/login"}
         />
         <ProfileOptionCard icon={<RiFileUserLine/>}
         text={"Know something more about us"}
         btnText={"About us"}
         pageLink={user ? '/edit-profile' : "/login"}
         />
          

        </div></div>

      </div>
    </section>
  );
};
export default Profile;
