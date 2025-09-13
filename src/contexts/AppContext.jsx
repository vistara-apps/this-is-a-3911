import React, { createContext, useContext, useReducer } from 'react'
import { mockData } from '../data/mockData'

const AppContext = createContext()

const initialState = {
  user: null,
  subscription: null,
  cart: [],
  boxes: mockData.boxes,
  products: mockData.products,
  suppliers: mockData.suppliers,
  orders: mockData.orders,
  subscriptionTiers: mockData.subscriptionTiers,
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload }
    case 'SET_SUBSCRIPTION':
      return { ...state, subscription: action.payload }
    case 'ADD_TO_CART':
      return { ...state, cart: [...state.cart, action.payload] }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(item => item.id !== action.payload) }
    case 'UPDATE_SUBSCRIPTION_PREFERENCES':
      return { 
        ...state, 
        subscription: { 
          ...state.subscription, 
          preferences: { ...state.subscription.preferences, ...action.payload } 
        } 
      }
    case 'ADD_ORDER':
      return { ...state, orders: [...state.orders, action.payload] }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}