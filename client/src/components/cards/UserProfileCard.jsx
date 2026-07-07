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
                defaultValue={name}
              />
              <input
                type="text"
                className="readOnlyInput"
                defaultValue={email}
              />
            </div>

            <div className="flex  gap-2">
              <input
                type="text"
                readOnly
                defaultValue={wallet }
                className="readOnlyInput"
              />
              <input
                type="text"
                readOnly
                defaultValue={rank}
                className="readOnlyInput"
              />
            </div>

            <div className="flex  gap-2">
              <input
                type="text"
                readOnly
                defaultValue={follower}
                className="readOnlyInput"
              />
              <input
                type="text"
                readOnly
                defaultValue={following }
                className="readOnlyInput"
              />
            </div>
          </div>
        </div>
    </>
  )
}
export default UserProfileCard