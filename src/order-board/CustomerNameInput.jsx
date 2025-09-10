import React from 'react'

function CustomerNameInput({ customerInfo, handleNameChange }) {
    return (
        <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Customer Name</label>
            <input
                value={customerInfo.name}
                onChange={handleNameChange}
                type="text"
                name="customerName"
                required
                className="w-full bg-gray-700 bg-opacity-50 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300" />
        </div>
    )
}

export default CustomerNameInput