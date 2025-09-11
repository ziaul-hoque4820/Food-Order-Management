/* eslint-disable no-unused-vars */
import React, { useState } from 'react'
import CustomerNameInput from './CustomerNameInput';
import FoodItemList from './FoodItemList';
import PlaceOrderButton from './PlaceOrderButton';

function CreateOrder({ onOrderSubmit }) {
    const [customerName, setCustomerName] = useState({ name: '' });
    const [selectedItems, setSelectedItems] = useState([]);

    const handleNameChange = (e) => {
        setCustomerName({ name: e.target.value });
    };

    const toggleItemSelection = (item) => {
        const isSelected = selectedItems.find(selecte => selecte.id === item.id);
        if (isSelected) {
            const updatedItems = selectedItems.filter(selecte => selecte.id !== item.id);
            setSelectedItems(updatedItems);
        } else {
            setSelectedItems([...selectedItems, item]);
        }
    };

    const claculateTotal = () => {
        return selectedItems.reduce((total, item) => total + item.price, 0);
    };

    const handleFoodOrder = () => {
        if (customerName.name && selectedItems.length > 0) {
            const orderData = {
                customerName: customerName.name,
                items: selectedItems,
                totalAmount: claculateTotal()
            };
            onOrderSubmit(orderData);
            setCustomerName({ name: '' });
            setSelectedItems([]);
        } else {
            alert('Please enter customer name and select at least one item.');
        }
    }


    return (
        <div className="bg-cardbg rounded-lg p-6 h-[calc(100vh_-_130px)]">
            <h2 className="text-xl font-bold mb-1">CREATE ORDER</h2>
            <p className="text-gray-400 text-sm mb-4">
                Accurately fulfill customer orders based on a precise understanding of their requirements.
            </p>
            <CustomerNameInput
                customerInfo={customerName}
                handleNameChange={handleNameChange}
            />
            <FoodItemList
                toggleItemSelection={toggleItemSelection}
                selectedItems={selectedItems}
            />
            <PlaceOrderButton 
                claculateTotal={claculateTotal}
                handleFoodOrder={handleFoodOrder}
            />
        </div>
    )
}

export default CreateOrder