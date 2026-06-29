const HomePageWinner = () => {
  return (
    <section className="h-full py-20 bg-primary/80 ">
      <div className="flex w-full h-full gap-5 flex-col md:flex-row-reverse">
        <div className=" w-full h-120 ">
          <img src="./Gaming.svg" alt=""
          className="h-full w-full"
          />
        </div>
      <div className=" w-full h-120 pt-5 ">
        <h2 className=" text-3xl md:text-5xl font-semibold text-center md:text-left ">Meet the <span className="text-secondary">Winner</span></h2>
        <h2 className="mt-5 text-4xl  md:text-6xl font-semibold text-center md:text-left">The Winner of 2025 <br /> <span className="text-secondary font-bold relative winner-sub-text">Team alpha</span></h2>
        <div className="mt-5 md:mt-10 text-lg  font-semibold text-text/80 text-center md:text-left">
          <p>
            Every year, the tournament brings together the best teams to compete for glory, showcasing skill, strategy, and passion. The yearly championship has become more than just a competition — it’s a celebration of dedication and teamwork. In 2025, the spotlight shines on Team Alpha, who rose above every challenge to claim the title of yearly winner. Their victory marks not only a milestone in the tournament’s history but also sets the stage for future champions to aim even higher.
          </p>
        </div>
      </div>
      </div>
    </section>
  )
}
export default HomePageWinner