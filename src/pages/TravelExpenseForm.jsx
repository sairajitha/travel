import React, { useState } from "react";
import { PlusCircle, Paperclip } from "lucide-react";
import Navbar from "../component/Navbar";

export default function TravelExpenseForm() {
  const [supported, setSupported] = useState([{ date: "", particulars: "", travel: "", lodging: "", misc: "" }]);
  const [unsupported, setUnsupported] = useState([{ date: "", particulars: "", travel: "", lodging: "", misc: "" }]);
  const [attachments, setAttachments] = useState([]);
  const [form, setForm] = useState({
    name: "",
    place: "",
    designation: "",
    duration: "",
    purpose: "",
    advance: "",
  });

  const handleExpenseChange = (list, setList, i, field, val) => {
    const updated = [...list];
    updated[i][field] = val;
    setList(updated);
  };

  const addRow = (list, setList) => {
    setList([...list, { date: "", particulars: "", travel: "", lodging: "", misc: "" }]);
  };

  const calcTotal = (list) =>
    list.reduce(
      (sum, item) =>
        sum + (Number(item.travel) || 0) + (Number(item.lodging) || 0) + (Number(item.misc) || 0),
      0
    );

  const totalA = calcTotal(supported);
  const totalB = calcTotal(unsupported);
  const grandTotal = totalA + totalB;
  const balance = grandTotal - (Number(form.advance) || 0);

  const handleFiles = (e) => {
    setAttachments([...attachments, ...Array.from(e.target.files)]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 py-10 px-4 pt-0">
        <Navbar />
      <div className="max-w-6xl mx-auto bg-white shadow-2xl rounded-3xl p-10 border border-blue-100 mt-10">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-blue-800 tracking-wide">
            Travelling Expenses Statement
          </h1>
          <p className="text-gray-500 mt-1 hidden">Date: {new Date().toLocaleDateString()}</p>
        </div>

        {/* Employee Info */}
        <SectionCard title="Travel Information">
          <div className="grid md:grid-cols-2 gap-6">
            {/* <InputField label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} /> */}
            <InputField label="Place of Visit" value={form.place} onChange={(v) => setForm({ ...form, place: v })} />
            {/* <InputField label="Designation" value={form.designation} onChange={(v) => setForm({ ...form, designation: v })} /> */}
            <InputField label="Camp Duration" value={form.duration} onChange={(v) => setForm({ ...form, duration: v })} />
          </div>
        </SectionCard>

        {/* Supported Expenses */}
        <ExpenseTable title="Expenses Supported by Bills/Receipts" data={supported} setData={setSupported} addRow={addRow} color="blue" />

        {/* Unsupported Expenses */}
        <ExpenseTable title="Expenses Not Supported by Bills/Receipts" data={unsupported} setData={setUnsupported} addRow={addRow} color="indigo" />

        {/* Totals */}
        <SectionCard title="Expense Summary">
          <div className="text-right text-gray-700 space-y-2">
            <p className="font-medium">Sub Total (A): ₹{totalA.toFixed(2)}</p>
            <p className="font-medium">Sub Total (B): ₹{totalB.toFixed(2)}</p>
            <hr className="my-2 border-gray-300" />
            <p className="text-xl font-semibold text-blue-700">
              Total (A + B): ₹{grandTotal.toFixed(2)}
            </p>
          </div>
        </SectionCard>

        {/* Purpose, Advance & Attachments */}
        <SectionCard title="Additional Details">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">
                Purpose of Visit
              </label>
              <textarea
                value={form.purpose}
                onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                rows="4"
                placeholder="Describe the purpose of this trip..."
                className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 bg-blue-50/30"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">
                Advance Drawn (₹)
              </label>
              <input
                type="number"
                value={form.advance}
                onChange={(e) => setForm({ ...form, advance: e.target.value })}
                className="w-full border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 bg-blue-50/30"
              />
              <p className="mt-3 text-sm font-semibold text-green-700 bg-green-50 p-2 rounded-lg">
                Balance Due to Employee: ₹{balance.toFixed(2)}
              </p>
            </div>
          </div>

          {/* Attachments */}
          <div className="mt-8">
            <label className="block text-sm font-semibold text-gray-600 mb-2 flex items-center gap-2">
              <Paperclip size={18} /> Upload Supporting Attachments
            </label>
            <div className="border-2 border-dashed border-blue-300 rounded-2xl bg-blue-50 p-6 text-center hover:bg-blue-100 transition">
              <input
                type="file"
                multiple
                onChange={handleFiles}
                className="block w-full text-sm text-gray-600 cursor-pointer"
              />
              <p className="text-xs text-gray-500 mt-2">
                You can upload multiple files (images, PDFs, receipts)
              </p>
            </div>

            {attachments.length > 0 && (
              <ul className="mt-4 grid sm:grid-cols-2 gap-2 text-sm text-gray-700">
                {attachments.map((file, i) => (
                  <li key={i} className="bg-blue-50 p-2 rounded-lg border border-blue-100">
                    📎 {file.name}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </SectionCard>

        {/* Submit */}
        <div className="mt-10 text-center">
          <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 rounded-full font-semibold shadow-lg transition-transform transform hover:-translate-y-0.5">
            Submit Expense Report
          </button>
        </div>
      </div>
    </div>
  );
}

/* ----------- COMPONENTS -------------- */
function SectionCard({ title, children }) {
  return (
    <div className="bg-white rounded-3xl shadow-md p-6 border border-gray-100 mb-8">
      <h3 className="text-lg font-semibold text-blue-800 mb-4 border-b pb-2">
        {title}
      </h3>
      {children}
    </div>
  );
}

function InputField({ label, value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-600 mb-1">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={label}
        className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 bg-blue-50/30"
      />
    </div>
  );
}

function ExpenseTable({ title, data, setData, addRow, color }) {
  const handleChange = (i, field, val) => {
    const updated = [...data];
    updated[i][field] = val;
    setData(updated);
  };
  const rowTotal = (r) =>
    (Number(r.travel) || 0) + (Number(r.lodging) || 0) + (Number(r.misc) || 0);

  return (
    <SectionCard title={title}>
      <div className="overflow-x-auto rounded-xl border border-gray-100">
        <table className="min-w-full text-sm text-center">
          <thead className={`bg-${color}-100 text-${color}-800`}>
            <tr>
              <th className="border p-2">Date</th>
              <th className="border p-2">Particulars</th>
              <th className="border p-2">Air/Train Travel</th>
              <th className="border p-2">Boarding & Lodging</th>
              <th className="border p-2">Misc.</th>
              <th className="border p-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {data.map((r, i) => (
              <tr key={i} className="hover:bg-blue-50 transition">
                <td className="border p-1">
                  <input
                    type="date"
                    value={r.date}
                    onChange={(e) => handleChange(i, "date", e.target.value)}
                    className="w-full border-gray-200 rounded-lg p-1 bg-white"
                  />
                </td>
                <td className="border p-1">
                  <input
                    value={r.particulars}
                    onChange={(e) => handleChange(i, "particulars", e.target.value)}
                    placeholder="Enter details"
                    className="w-full border-gray-200 rounded-lg p-1 bg-white"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="number"
                    value={r.travel}
                    onChange={(e) => handleChange(i, "travel", e.target.value)}
                    className="w-full border-gray-200 rounded-lg p-1 text-right bg-white"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="number"
                    value={r.lodging}
                    onChange={(e) => handleChange(i, "lodging", e.target.value)}
                    className="w-full border-gray-200 rounded-lg p-1 text-right bg-white"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="number"
                    value={r.misc}
                    onChange={(e) => handleChange(i, "misc", e.target.value)}
                    className="w-full border-gray-200 rounded-lg p-1 text-right bg-white"
                  />
                </td>
                <td className="border p-1 font-semibold text-right text-blue-700">
                  ₹{rowTotal(r).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button
        onClick={() => addRow(data, setData)}
        className="mt-3 flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700 transition"
      >
        <PlusCircle size={18} /> Add Row
      </button>
    </SectionCard>
  );
}
