/* eslint-disable no-unused-vars */
import OrderStats from './OrderStats';
import OrderFilter from './OrderFilter';
import OrderTable from './OrderTable';

function OrderSummary() {


    return (
        <div className="md:col-span-2 h-[calc(100vh_-_130px)]">
            {/* Order Summary  */}
            <div>
                <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                <OrderStats />
            </div>

            {/* Order Reports  */}
            <div>
                <OrderFilter />
                <OrderTable />
            </div>
        </div>
    )
}

export default OrderSummary