const Footer = () => {
  return (
    <footer className=" bg-black border-t t border-primary/50 backdrop-blur-2xl space-y-5 relative z-100 w-full  px-10 py-5 ">
        <div className="text-4xl font-semibold"><span className="text-secondary">MRA</span> Esport</div>
        <div className=" w-full h-full flex flex-col md:flex-row justify-between flex-wrap ">
             <div className="flex flex-col gap-3">
                <h3 className="text-2xl font-semibold text-text/80" >Social links</h3>
                <ul>
                    <li><a href="">Home</a></li>
                    <li><a href="">About</a></li>
                    <li><a href="">Privacy</a></li>
                </ul>
            </div>
            
            <div className="flex flex-col gap-3 ">
                <h3 className="text-2xl font-semibold text-text/80" >About Us</h3>
                <ul >
                    <li><a href="">MRA Esport</a></li>
                    <li><a href="">MRA Coder</a></li>
                    
                </ul>
            </div>
            <div className="flex flex-col gap-3">
                <h3 className="text-2xl font-semibold text-text/80" >Contact Us</h3>
                <ul>
                    <li><a href="">MRA Esport</a></li>
                    <li><a href="">MRA Coder</a></li>
                    <li><a href="">Tournament Team</a></li>
                </ul>
            </div>
           
            <div className="flex flex-col gap-3">
                <h3 className="text-2xl font-semibold text-text/80" >Privacy & Policy</h3>
                <ul>
                    <li><a href="">Privacy & Policy</a></li>
                    
                </ul>
            </div>
        </div>
        <div className="p-5  w-full  mt-5 flex gap-5 items-center justify-center ">
                <span className=" hidden md:block h-[2px] w-48  bg-white/50 rounded "></span>
                <p className="text-text/80">© 2024 Rehan Ali Akbar. All rights reserved <span className="text-text/50 font-semibold underline"><a href="">MRA coder</a>.</span></p>
                <span className=" hidden md:block h-[2px] w-48  bg-white/50 rounded "></span>
        </div>
    </footer>
  )
}
export default Footer