/* eslint-disable no-unused-vars */
import React, { useState } from 'react'
import CustomerNameInput from './CustomerNameInput';
import FoodItemList from './FoodItemList';
import PlaceOrderButton from './PlaceOrderButton';

function CreateOrder() {

    return (
        <div className="bg-cardbg rounded-lg p-6 h-[calc(100vh_-_130px)]">
            <h2 className="text-xl font-bold mb-1">CREATE ORDER</h2>
            <p className="text-gray-400 text-sm mb-4">
                Accurately fulfill customer orders based on a precise understanding of their requirements.
            </p>
            <CustomerNameInput />
            <FoodItemList />
            <PlaceOrderButton />
        </div>
    )
}

export default CreateOrder