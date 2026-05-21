import { useEffect, useState } from "react";
import API from "../../services/api";
import Layout from "../../components/Layout";
import AddBook from "./Addbook";
import { toast } from "react-toastify";

function Books() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  const fetchBooks = async () => {
    try {
      const res = await API.get("/books");
      setBooks(res.data);
    } catch (error) {
      toast.error("Failed to fetch books");
    }
  };

  const deleteBook = async (id) => {
    try {
      await API.delete(`/books/${id}`);
      toast.success("Book Deleted");
      fetchBooks();
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase()) ||
      book.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout>
      <AddBook fetchBooks={fetchBooks} />

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-5 border-b bg-gradient-to-r from-gray-50 to-white">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
            📚 Books Library
          </h2>
          <div className="relative w-full sm:w-72">
            <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search by title, author or category..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="block md:hidden divide-y divide-gray-200">
          {filteredBooks.map((book) => (
            <div key={book._id} className="p-4 hover:bg-gray-50 transition">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg text-gray-800">{book.title}</h3>
                <button
                  onClick={() => deleteBook(book._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <p><span className="text-gray-500">Author:</span> {book.author}</p>
                <p><span className="text-gray-500">Category:</span> {book.category}</p>
                <p><span className="text-gray-500">Quantity:</span> {book.quantity}</p>
                <p><span className="text-gray-500">Available:</span> {book.available}</p>
                <p><span className="text-gray-500">Type:</span> {book.type}</p>
              </div>
            </div>
          ))}
          {filteredBooks.length === 0 && (
            <div className="text-center py-8 text-gray-500">No books found</div>
          )}
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left">Title</th>
                <th className="p-3 text-left">Author</th>
                <th className="p-3 text-left">Category</th>
                <th className="p-3 text-center">Qty</th>
                <th className="p-3 text-center">Avail</th>
                <th className="p-3 text-left">Type</th>
                <th className="p-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredBooks.map((book) => (
                <tr key={book._id} className="border-t hover:bg-gray-50 transition">
                  <td className="p-3 font-medium">{book.title}</td>
                  <td className="p-3">{book.author}</td>
                  <td className="p-3">{book.category}</td>
                  <td className="p-3 text-center">{book.quantity}</td>
                  <td className="p-3 text-center">{book.available}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded-full text-xs ${book.type === 'Book' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                      {book.type}
                    </span>
                  </td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => deleteBook(book._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredBooks.length === 0 && (
            <div className="text-center py-8 text-gray-500">No books found</div>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default Books;