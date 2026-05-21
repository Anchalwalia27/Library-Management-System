import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import API from "../../services/api";
import { toast } from "react-toastify";

function IssueBook() {
  const [books, setBooks] = useState([]);
  const [formData, setFormData] = useState({
    member: "",
    bookId: "",
    author: "",
    issueDate: "",
    returnDate: "",
    remarks: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchBooks = async () => {
    try {
      const res = await API.get("/books");
      setBooks(res.data.filter((book) => book.available > 0));
    } catch (error) {
      toast.error("Failed to fetch books");
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleBookChange = (e) => {
    const selectedBook = books.find((book) => book._id === e.target.value);
    const today = new Date();
    const returnDate = new Date();
    returnDate.setDate(today.getDate() + 15);

    setFormData({
      ...formData,
      bookId: selectedBook._id,
      author: selectedBook.author,
      issueDate: today.toISOString().split("T")[0],
      returnDate: returnDate.toISOString().split("T")[0],
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.member || !formData.bookId) {
      toast.error("Please select a book and enter member name");
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      await API.post("/transactions/issue", formData);
      toast.success("Book Issued Successfully!");
      
      setFormData({
        member: "",
        bookId: "",
        author: "",
        issueDate: "",
        returnDate: "",
        remarks: "",
      });
      
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to issue book");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
            📖 Issue Book
          </h1>
          <p className="text-gray-500 mt-1">Issue a book to a library member</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-green-600 to-teal-600 px-6 py-4">
            <h2 className="text-xl font-bold text-white">Issue Transaction</h2>
            <p className="text-green-100 text-sm">Fill in the details below</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Member Name */}
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1 block">
                Member Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <input
                  type="text"
                  name="member"
                  placeholder="Enter member name"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                  onChange={handleChange}
                  value={formData.member}
                  required
                />
              </div>
            </div>

            {/* Select Book */}
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1 block">
                Select Book <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <select
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none bg-white appearance-none cursor-pointer"
                  onChange={handleBookChange}
                >
                  <option value="">Select a book</option>
                  {books.map((book) => (
                    <option key={book._id} value={book._id}>
                      {book.title} (Available: {book.available})
                    </option>
                  ))}
                </select>
                <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Author (Disabled) */}
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1 block">
                Author
              </label>
              <div className="relative">
                <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <input
                  type="text"
                  value={formData.author}
                  disabled
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg bg-gray-50 text-gray-600"
                />
              </div>
            </div>

            {/* Dates Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">
                  Issue Date
                </label>
                <input
                  type="date"
                  name="issueDate"
                  value={formData.issueDate}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">
                  Return Date (15 days)
                </label>
                <input
                  type="date"
                  name="returnDate"
                  value={formData.returnDate}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Remarks */}
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1 block">
                Remarks (Optional)
              </label>
              <textarea
                name="remarks"
                placeholder="Any additional notes..."
                rows="3"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none resize-none"
                onChange={handleChange}
                value={formData.remarks}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-green-600 to-teal-600 text-white py-3 rounded-lg font-semibold hover:from-green-700 hover:to-teal-700 transition transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-md"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Issue Book
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default IssueBook;