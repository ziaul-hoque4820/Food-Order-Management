/* eslint-disable no-unused-vars */
import OrderStats from './OrderStats';
import OrderFilter from './OrderFilter';
import OrderTable from './OrderTable';
import { useState } from 'react';

function OrderSummary({ order, setOrder }) {
    const [filter, setFilter] = useState('All');

    const handleFilterChange = (e) => {
        setFilter(e.target.value);
    };

    const filterOrders = order.filter(item => {
        if (filter === 'All') return true;

        return item.status === filter.toUpperCase();
    });

    const totalOrders = filterOrders.length;
    const pendingOrders = filterOrders.filter(item => item.status === 'PENDING').length;
    const deliveredOrders = filterOrders.filter(item => item.status === 'DELIVERED').length;

    const handleDelete = (id) => {
        const updatedOrders = order.filter(item => item.id !== id);
        setOrder(updatedOrders);
    };

    const handleDeliver = (orderId) => {
        setOrder(prevOrders =>
            prevOrders.map(item =>
                item.id === orderId ? { ...item, status: "DELIVERED" } : item
            )
        )
    }

    return (
        <div className="md:col-span-2 h-[calc(100vh_-_130px)]">
            {/* Order Summary  */}
            <div>
                <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                <OrderStats
                    totalOrders={totalOrders}
                    pendingOrders={pendingOrders}
                    deliveredOrders={deliveredOrders}
                />
            </div>

            {/* Order Reports  */}
            <div>
                <OrderFilter 
                    filter={filter}
                    handleFilterChange={handleFilterChange}
                />
                <OrderTable
                    orders={filterOrders}
                    handleDelete={handleDelete}
                    handleDeliver={handleDeliver}
                />
            </div>
        </div>
    )
}

export default OrderSummary