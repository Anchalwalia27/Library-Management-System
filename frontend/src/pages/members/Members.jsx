import { useEffect, useState, useContext } from "react";
import Layout from "../../components/Layout";
import API from "../../services/api";
import { toast } from "react-toastify";
import { AuthContext } from "../../context/AuthContext";

function Members() {
  const { user } = useContext(AuthContext);
  const [members, setMembers] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    membershipType: "6 Months",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // FETCH MEMBERS
  const fetchMembers = async () => {
    try {
      const res = await API.get("/members");
      setMembers(res.data);
    } catch (error) {
      toast.error("Failed to fetch members");
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  // HANDLE CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ADD MEMBER
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone) {
      toast.error("Please fill all required fields");
      return;
    }
    
    setIsSubmitting(true);
    try {
      await API.post("/members", formData);
      toast.success("Member Added Successfully!");
      setFormData({
        name: "",
        email: "",
        phone: "",
        membershipType: "6 Months",
      });
      fetchMembers();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add member");
    } finally {
      setIsSubmitting(false);
    }
  };

  // EXTEND MEMBERSHIP
  const extendMembership = async (id) => {
    try {
      await API.put(`/members/extend/${id}`);
      toast.success("Membership Extended!");
      fetchMembers();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to extend membership");
    }
  };

  // CANCEL MEMBERSHIP
  const cancelMembership = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this membership?")) {
      return;
    }
    
    try {
      await API.put(`/members/cancel/${id}`);
      toast.success("Membership Cancelled");
      fetchMembers();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to cancel membership");
    }
  };

  const getStatusColor = (status, expiryDate) => {
    if (status !== "Active") return "bg-red-500";
    const expiry = new Date(expiryDate);
    const today = new Date();
    const daysLeft = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
    if (daysLeft <= 7) return "bg-yellow-500";
    return "bg-green-500";
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
            👥 Member Management
          </h1>
          <p className="text-gray-500 mt-1">Manage library members and their memberships</p>
        </div>

        {/* ADD MEMBER FORM - Admin Only */}
        {user?.role === "admin" && (
          <div className="bg-white rounded-2xl shadow-lg mb-8 overflow-hidden">
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4">
              <h2 className="text-xl font-bold text-white">Add New Member</h2>
              <p className="text-purple-100 text-sm">Fill in the details to register a new member</p>
            </div>

            <form onSubmit={handleSubmit} className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter member name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter email address"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="phone"
                    placeholder="Enter phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">
                    Membership Plan
                  </label>
                  <select
                    name="membershipType"
                    value={formData.membershipType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none bg-white"
                  >
                    <option value="6 Months">📅 6 Months</option>
                    <option value="1 Year">📅 1 Year</option>
                    <option value="2 Years">📅 2 Years</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Adding Member..." : "+ Add Member"}
              </button>
            </form>
          </div>
        )}

        {/* MEMBERS LIST */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 px-6 py-4">
            <h2 className="text-xl font-bold text-white">Members List</h2>
            <p className="text-gray-300 text-sm">Total Members: {members.length}</p>
          </div>

          {/* Mobile Card View */}
          <div className="block md:hidden divide-y divide-gray-200">
            {members.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <svg className="w-16 h-16 mx-auto text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <p>No members found</p>
              </div>
            ) : (
              members.map((member) => (
                <div key={member._id} className="p-4 hover:bg-gray-50 transition">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-gray-800">{member.name}</h3>
                      <p className="text-xs text-gray-500 mt-1">#{member.membershipNumber}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs text-white ${getStatusColor(member.status, member.expiryDate)}`}>
                      {member.status}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-sm mt-3">
                    <p><span className="text-gray-500">Email:</span> {member.email}</p>
                    <p><span className="text-gray-500">Phone:</span> {member.phone}</p>
                    <p><span className="text-gray-500">Plan:</span> {member.membershipType}</p>
                    <p><span className="text-gray-500">Expiry:</span> {new Date(member.expiryDate).toLocaleDateString()}</p>
                  </div>
                  
                  {user?.role === "admin" && (
                    <div className="flex gap-2 mt-3 pt-3 border-t">
                      <button
                        onClick={() => extendMembership(member._id)}
                        className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-blue-700 transition"
                      >
                        Extend
                      </button>
                      <button
                        onClick={() => cancelMembership(member._id)}
                        className="flex-1 bg-red-500 text-white px-3 py-2 rounded-lg text-sm hover:bg-red-600 transition"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-4 text-left">Member No.</th>
                  <th className="p-4 text-left">Name</th>
                  <th className="p-4 text-left">Email</th>
                  <th className="p-4 text-left">Phone</th>
                  <th className="p-4 text-left">Plan</th>
                  <th className="p-4 text-left">Expiry</th>
                  <th className="p-4 text-left">Status</th>
                  {user?.role === "admin" && <th className="p-4 text-left">Actions</th>}
                </tr>
              </thead>
              <tbody>
                {members.length === 0 ? (
                  <tr>
                    <td colSpan={user?.role === "admin" ? 8 : 7} className="text-center py-12 text-gray-500">
                      No members found
                    </td>
                  </tr>
                ) : (
                  members.map((member) => (
                    <tr key={member._id} className="border-t hover:bg-gray-50 transition">
                      <td className="p-4 text-sm font-mono">{member.membershipNumber}</td>
                      <td className="p-4 font-medium">{member.name}</td>
                      <td className="p-4">{member.email}</td>
                      <td className="p-4">{member.phone}</td>
                      <td className="p-4">{member.membershipType}</td>
                      <td className="p-4">{new Date(member.expiryDate).toLocaleDateString()}</td>
                      <td className="p-4">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs text-white ${getStatusColor(member.status, member.expiryDate)}`}>
                          {member.status}
                        </span>
                      </td>
                      {user?.role === "admin" && (
                        <td className="p-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => extendMembership(member._id)}
                              className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-700 transition"
                            >
                              Extend
                            </button>
                            <button
                              onClick={() => cancelMembership(member._id)}
                              className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600 transition"
                            >
                              Cancel
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Members;