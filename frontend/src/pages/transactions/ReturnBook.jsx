import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import API from "../../services/api";
import { toast } from "react-toastify";

function ReturnBook() {
  const [transactions, setTransactions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [finePaid, setFinePaid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // FETCH ISSUED BOOKS
  const fetchTransactions = async () => {
    try {
      const res = await API.get("/transactions");
      const issued = res.data.filter((t) => t.status === "Issued");
      setTransactions(issued);
    } catch (error) {
      toast.error("Failed to fetch transactions");
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // RETURN BOOK
  const handleReturn = async () => {
    if (!selected) {
      toast.error("Please select a book to return");
      return;
    }

    const fine = calculateFine(selected.returnDate);
    if (fine > 0 && !finePaid) {
      toast.error("Please confirm that fine has been paid");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await API.put("/transactions/return", {
        transactionId: selected._id,
        actualReturnDate: new Date(),
        finePaid,
      });
      toast.success(res.data.message || "Book returned successfully");
      fetchTransactions();
      setSelected(null);
      setFinePaid(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to return book");
    } finally {
      setIsSubmitting(false);
    }
  };

  // FINE CALCULATION
  const calculateFine = (returnDate) => {
    const today = new Date();
    const due = new Date(returnDate);
    if (today <= due) return 0;
    const lateDays = Math.ceil((today - due) / (1000 * 60 * 60 * 24));
    return lateDays * 10;
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
            🔄 Return Book
          </h1>
          <p className="text-gray-500 mt-1">Process book returns and calculate fines</p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-orange-600 to-red-600 px-6 py-4">
            <h2 className="text-xl font-bold text-white">Active Issued Books</h2>
            <p className="text-orange-100 text-sm">Select a book to process return</p>
          </div>

          {/* Mobile Card View */}
          <div className="block md:hidden divide-y divide-gray-200">
            {transactions.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <svg className="w-16 h-16 mx-auto text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <p>No issued books found</p>
              </div>
            ) : (
              transactions.map((transaction) => {
                const fine = calculateFine(transaction.returnDate);
                const isSelected = selected?._id === transaction._id;
                return (
                  <div
                    key={transaction._id}
                    className={`p-4 hover:bg-gray-50 transition cursor-pointer ${
                      isSelected ? "bg-orange-50 border-l-4 border-orange-500" : ""
                    }`}
                    onClick={() => {
                      setSelected(transaction);
                      setFinePaid(false);
                    }}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-bold text-gray-800">{transaction.book?.title || "Unknown"}</h3>
                        <p className="text-sm text-gray-600 mt-1">Member: {transaction.member}</p>
                      </div>
                      <div
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          fine > 0 ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
                        }`}
                      >
                        ₹{fine}
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 mt-2">
                      Due: {new Date(transaction.returnDate).toLocaleDateString()}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-4 text-left w-16">Select</th>
                  <th className="p-4 text-left">Member</th>
                  <th className="p-4 text-left">Book</th>
                  <th className="p-4 text-left">Due Date</th>
                  <th className="p-4 text-left">Fine</th>
                </tr>
              </thead>
              <tbody>
                {transactions.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-12 text-gray-500">
                      No issued books found
                    </td>
                  </tr>
                ) : (
                  transactions.map((transaction) => {
                    const fine = calculateFine(transaction.returnDate);
                    return (
                      <tr
                        key={transaction._id}
                        className={`border-t hover:bg-gray-50 transition cursor-pointer ${
                          selected?._id === transaction._id ? "bg-orange-50" : ""
                        }`}
                        onClick={() => {
                          setSelected(transaction);
                          setFinePaid(false);
                        }}
                      >
                        <td className="p-4 text-center">
                          <input
                            type="radio"
                            name="selectedBook"
                            checked={selected?._id === transaction._id}
                            onChange={() => {
                              setSelected(transaction);
                              setFinePaid(false);
                            }}
                            className="w-4 h-4 text-orange-600 focus:ring-orange-500 cursor-pointer"
                          />
                        </td>
                        <td className="p-4 font-medium">{transaction.member}</td>
                        <td className="p-4">{transaction.book?.title}</td>
                        <td className="p-4">
                          <span
                            className={`inline-block px-2 py-1 rounded-full text-xs ${
                              new Date(transaction.returnDate) < new Date()
                                ? "bg-red-100 text-red-700"
                                : "bg-green-100 text-green-700"
                            }`}
                          >
                            {new Date(transaction.returnDate).toLocaleDateString()}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className={`font-semibold ${fine > 0 ? "text-red-600" : "text-green-600"}`}>
                            ₹{fine}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Return Details Modal */}
        {selected && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
              <div className="bg-gradient-to-r from-orange-600 to-red-600 px-6 py-4 rounded-t-2xl">
                <h2 className="text-xl font-bold text-white">Return Confirmation</h2>
                <p className="text-orange-100 text-sm">Review return details</p>
              </div>

              <div className="p-6 space-y-4">
                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Member:</span>
                    <span className="font-semibold">{selected.member}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Book:</span>
                    <span className="font-semibold">{selected.book?.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Due Date:</span>
                    <span className="font-semibold">
                      {new Date(selected.returnDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span className="text-gray-600">Fine Amount:</span>
                    <span
                      className={`font-bold text-lg ${
                        calculateFine(selected.returnDate) > 0 ? "text-red-600" : "text-green-600"
                      }`}
                    >
                      ₹{calculateFine(selected.returnDate)}
                    </span>
                  </div>
                </div>

                {calculateFine(selected.returnDate) > 0 && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={finePaid}
                        onChange={(e) => setFinePaid(e.target.checked)}
                        className="w-4 h-4 text-red-600 focus:ring-red-500"
                      />
                      <span className="text-red-700 font-medium">✓ Fine has been paid</span>
                    </label>
                  </div>
                )}

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={handleReturn}
                    disabled={isSubmitting}
                    className="flex-1 bg-gradient-to-r from-green-600 to-teal-600 text-white py-3 rounded-lg font-semibold hover:from-green-700 hover:to-teal-700 transition transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Processing..." : "Confirm Return"}
                  </button>
                  <button
                    onClick={() => {
                      setSelected(null);
                      setFinePaid(false);
                    }}
                    className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default ReturnBook;