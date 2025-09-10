import React from 'react'
import FilterIcon from '../icon/FilterIcon'

function OrderFilter() {
    return (
        <div className="flex justify-between">
            <h2 className="text-xl font-bold mb-4">Order Reports</h2>

            <div className="flex gap-4 items-center">
                <FilterIcon />
                <select
                    className="appearance-none bg-zinc-900 accent-orange-600 border-none outline-none rounded-sm">
                    <option>All</option>
                    <option>Pending</option>
                    <option>Delivered</option>
                </select>
            </div>
        </div>
    )
}

export default OrderFilter