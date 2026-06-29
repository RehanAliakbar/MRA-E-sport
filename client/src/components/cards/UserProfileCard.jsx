const UserProfileCard = ({name, img, email, wallet, rank, follower, following}) => {
  return (
    <>
    <div className="grid-card grid-card-flex p-3 items-center ">
          <div className="h-40 w-40 border border-primary rounded-full  ">
            <img src={img? img :"./public/profile.svg"} className="image" alt="" />
          </div>
          <div className="w-full bg-primary/10 rounded-lg p-3">
            <div>
              <input
                type="text"
                readOnly
                className="readOnlyInput"
                defaultValue={name? name : `username ${Math.floor(Math.random()) * 100}`}
              />
              <input
                type="text"
                className="readOnlyInput"
                defaultValue={email ? email : "Please login "}
              />
            </div>

            <div className="flex  gap-2">
              <input
                type="text"
                readOnly
                defaultValue={wallet ? wallet + "" :"0"}
                className="readOnlyInput"
              />
              <input
                type="text"
                readOnly
                defaultValue={rank ? rank : "Bronze"}
                className="readOnlyInput"
              />
            </div>

            <div className="flex  gap-2">
              <input
                type="text"
                readOnly
                defaultValue={follower ? follower : 0 + " " + "Follower"}
                className="readOnlyInput"
              />
              <input
                type="text"
                readOnly
                defaultValue={following ? following: 0 + " " + "Following" }
                className="readOnlyInput"
              />
            </div>
          </div>
        </div>
    </>
  )
}
export default UserProfileCard