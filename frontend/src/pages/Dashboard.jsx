import Layout from "../components/Layout";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

function Dashboard() {
  const { user } = useContext(AuthContext);

  const adminCards = [
    { title: "Total Books", value: 1247, icon: "📚", color: "from-blue-500 to-blue-600", change: "+12%" },
    { title: "Available Books", value: 892, icon: "📖", color: "from-green-500 to-green-600", change: "+8%" },
    { title: "Issued Books", value: 355, icon: "📤", color: "from-orange-500 to-orange-600", change: "+5%" },
    { title: "Members", value: 186, icon: "👥", color: "from-purple-500 to-purple-600", change: "+15%" },
  ];

  const userCards = [
    { title: "Currently Issued", value: 3, icon: "📤", color: "from-blue-500 to-blue-600", change: "Active" },
    { title: "Total Issued", value: 12, icon: "📚", color: "from-green-500 to-green-600", change: "This year" },
    { title: "Returned", value: 9, icon: "📥", color: "from-purple-500 to-purple-600", change: "75% rate" },
    { title: "Pending Returns", value: 3, icon: "⏰", color: "from-orange-500 to-orange-600", change: "Due soon" },
  ];

  const recentTransactions = [
    { id: 1, book: "The Great Gatsby", member: "John Doe", date: "Today", status: "issued" },
    { id: 2, book: "To Kill a Mockingbird", member: "Jane Smith", date: "Yesterday", status: "returned" },
    { id: 3, book: "1984", member: "Mike Johnson", date: "2 days ago", status: "issued" },
  ];

  return (
    <Layout>
      {/* Welcome Banner */}
      <div className="mb-8">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {user?.name?.split(' ')[0] || 'User'}! 👋
          </h1>
          <p className="text-indigo-100">
            Here's your library management overview
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {(user?.role === "admin" ? adminCards : userCards).map((card, index) => (
          <div
            key={index}
            className="group relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
          >
            <div className={`h-2 bg-gradient-to-r ${card.color}`}></div>
            
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">{card.icon}</span>
                <svg className="w-8 h-8 text-gray-300 group-hover:text-gray-400 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              
              <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wide">
                {card.title}
              </h3>
              
              <p className="text-4xl font-bold text-gray-800 mt-2">
                {card.value.toLocaleString()}
              </p>
              
              <div className="mt-4 flex items-center text-xs">
                <span className="text-green-600 flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                  {card.change}
                </span>
                <span className="text-gray-400 ml-2">from last month</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-800">Recent Transactions</h3>
            <Link to="/transactions" className="text-sm text-blue-600 hover:text-blue-700">
              View All →
            </Link>
          </div>
          
          <div className="divide-y divide-gray-100">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="px-6 py-4 hover:bg-gray-50 transition">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      transaction.status === 'issued' ? 'bg-blue-100' : 'bg-green-100'
                    }`}>
                      <span className={transaction.status === 'issued' ? 'text-blue-600' : 'text-green-600'}>
                        {transaction.status === 'issued' ? '📘' : '✅'}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{transaction.book}</p>
                      <p className="text-sm text-gray-500">Issued to {transaction.member}</p>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">{transaction.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b">
            <h3 className="text-lg font-bold text-gray-800">Quick Actions</h3>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-2 gap-4">
              <Link
                to="/issue-book"
                className="flex items-center justify-center gap-2 p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition font-medium"
              >
                📖 Issue Book
              </Link>
              
              <Link
                to="/return-book"
                className="flex items-center justify-center gap-2 p-3 bg-green-50 text-green-600 rounded-xl hover:bg-green-100 transition font-medium"
              >
                🔄 Return Book
              </Link>
              
              {user?.role === "admin" && (
                <>
                  <Link
                    to="/books"
                    className="flex items-center justify-center gap-2 p-3 bg-purple-50 text-purple-600 rounded-xl hover:bg-purple-100 transition font-medium"
                  >
                    ➕ Add Book
                  </Link>
                  
                  <Link
                    to="/members"
                    className="flex items-center justify-center gap-2 p-3 bg-orange-50 text-orange-600 rounded-xl hover:bg-orange-100 transition font-medium"
                  >
                    👥 Add Member
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;