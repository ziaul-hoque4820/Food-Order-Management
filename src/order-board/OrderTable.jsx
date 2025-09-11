import React from 'react'

function OrderTable({ orders, handleDelete, handleDeliver }) {
    return (
        <div className="bg-cardbg rounded-lg p-4">
            <div className="reports-container">
                <table className="min-w-full">
                    <thead>
                        <tr className="text-left text-sm">
                            <th className="pb-3 font-medium">ID</th>
                            <th className="pb-3 font-medium">Customer Name</th>
                            <th className="pb-3 font-medium">Items</th>
                            <th className="pb-3 font-medium">Amount</th>
                            <th className="pb-3 font-medium">Status</th>
                            <th className="pb-3 font-medium">Action</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {
                            orders.map(order => (
                                <tr
                                    key={order.id}
                                    className="border-t border-gray-700">
                                    <td className="py-3">{order.id}</td>
                                    <td className="py-3">{order.customerName}</td>
                                    <td className="py-3">{order.items.length}</td>
                                    <td className="py-3">{order.totalAmount}</td>
                                    <td className="py-3">
                                        <span className={order.status === "PENDING" ? 'text-red-500' : 'text-green-500'}>{order.status}</span>
                                    </td>
                                    <td className="py-3">
                                        <button
                                            onClick={() => handleDelete(order.id)}
                                            className="bg-gray-800 hover:bg-red-600 text-xs px-3 py-1 rounded-full mr-1 transition-colors duration-300">
                                            Delete
                                        </button>
                                        {order.status === 'PENDING' && (
                                            <button
                                                onClick={() => handleDeliver(order.id)}
                                                className="bg-gray-800 hover:bg-green-600 text-xs px-3 py-1 rounded-full transition-colors duration-300">
                                                DELIVER
                                            </button>
                                        )}
                                    </td>
                                </tr>
                                
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default OrderTable