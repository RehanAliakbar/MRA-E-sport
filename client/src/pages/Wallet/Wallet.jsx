import { useContext, useState } from "react";
import Input from "../../components/ui/Input";
import History from "../../components/cards/History";
import { useEffect } from "react";
import { getTransactionHistory } from "../../services/TransactionApi";
import { AuthContext } from "../../contexts/AuthContext";

const Wallet = () => {
  const { user, loading, setLoading } = useContext(AuthContext);
  const [upi, setUpi] = useState(true)
  const [bank, setBank] = useState(false)

  const [historyData, setHistoryData] = useState([]);

  useEffect(() => {
    const getHistory = async () => {
      const res = await getTransactionHistory();
      setHistoryData(res.data.history);
    };
    getHistory();
  }, []);

  const handleSubmit = (e)=>{
    e.preventDefault()
    alert("cant' Withdraw now, try again after some time. ")
  }

  const handleUpiClick = ()=>{
    setUpi(true)
    setBank(false)
  }
  const handleBankClick = ()=>{
    setUpi(false)
    setBank(true)
  }



  return (
    <>
      {loading ? (
        <p>loading...</p>
      ) : (
        <section>
          <div className="h-full w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            <div className="grid-card flex flex-col justify-between">
              <div className="flex flex-col justify-between ">
                <div className="grid-card-heading-bar ">
                  <h2 className="grid-card-hading">withdrawal</h2>
                  <p className="text-sm text-text/50 mb-10 ">
                    Secure, Save and fast Withdrawal with UPI
                  </p>
                </div>
                <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-5 p-3 ">
                  <Input placeholder={"Amount"} />
                  {
                    upi ? <Input placeholder={"UPI Id"} /> : (<>
                    <Input placeholder={"IFSC code"}/>
                    <Input placeholder={"Account number"}/>
                    </>) 
                  }
                  <button className="w-full bg-secondary/80 p-2 text-2xl rounded-lg mt-5">
                    Withdrawal
                  </button>
                </form>
              </div>

              <div className="flex p-3 gap-2">
                <div className="methodBtn" onClick={handleUpiClick}>UPI </div>
                <div className="methodBtn" onClick={handleBankClick}>Bank</div>
              </div>
            </div>

            <div className="grid-card  relative">
              <div>
                <div className="grid-card-heading-bar">
                  <h2 className="grid-card-hading ">Transactions</h2>
                  <p className="text-sm text-text/50 mb-10 ">
                    See your Transaction history here
                  </p>
                </div>
                <div className="w-full ">
                  <div className="h-full p-3 w-full flex flex-col gap-2.5">
                    {historyData.length !== 0 ? (
                      historyData.map((data) => (
                        <History
                          key={data._id}
                          amount={data.amount}
                          type={data.type}
                          reason={data.reason}
                          time={data.createdAt}
                        />
                      ))
                    ) : (
                      <>
                        <p className="text-2xl mt-10 text-text/50">
                          No transaction history.
                        </p>
                        <p className="text-sm font-bold text-text/50">
                          Purchase coin now
                        </p>
                        <div></div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="grid-card">
              <div>
                <div className="grid-card-heading-bar ">
                  <h2 className="grid-card-hading">Purchase Coins</h2>
                  <p className="text-sm text-text/50 mb-10 ">
                    Purchase more coin to earn more real money.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
};
export default Wallet;
