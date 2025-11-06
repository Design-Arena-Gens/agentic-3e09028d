'use client'

import { useState, useEffect } from 'react'

interface Expense {
  id: string
  description: string
  amount: number
  category: string
  type: 'income' | 'expense'
  date: string
}

export default function Home() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('food')
  const [type, setType] = useState<'income' | 'expense'>('expense')

  useEffect(() => {
    const stored = localStorage.getItem('expenses')
    if (stored) {
      setExpenses(JSON.parse(stored))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses))
  }, [expenses])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!description || !amount) return

    const newExpense: Expense = {
      id: Date.now().toString(),
      description,
      amount: parseFloat(amount),
      category,
      type,
      date: new Date().toISOString(),
    }

    setExpenses([newExpense, ...expenses])
    setDescription('')
    setAmount('')
    setCategory('food')
    setType('expense')
  }

  const handleDelete = (id: string) => {
    setExpenses(expenses.filter(exp => exp.id !== id))
  }

  const totalIncome = expenses
    .filter(exp => exp.type === 'income')
    .reduce((sum, exp) => sum + exp.amount, 0)

  const totalExpense = expenses
    .filter(exp => exp.type === 'expense')
    .reduce((sum, exp) => sum + exp.amount, 0)

  const balance = totalIncome - totalExpense

  return (
    <div className="container">
      <div className="header">
        <h1>Expense Tracker</h1>
      </div>

      <div className="summary">
        <div className="summary-card income">
          <h3>Income</h3>
          <div className="amount">${totalIncome.toFixed(2)}</div>
        </div>
        <div className="summary-card expense">
          <h3>Expenses</h3>
          <div className="amount">${totalExpense.toFixed(2)}</div>
        </div>
        <div className="summary-card">
          <h3>Balance</h3>
          <div className="amount" style={{ color: balance >= 0 ? '#10b981' : '#ef4444' }}>
            ${balance.toFixed(2)}
          </div>
        </div>
      </div>

      <div className="add-expense">
        <h2>Add Transaction</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Description</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., Groceries"
              required
            />
          </div>
          <div className="form-group">
            <label>Amount</label>
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              required
            />
          </div>
          <div className="form-group">
            <label>Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="food">Food</option>
              <option value="transport">Transport</option>
              <option value="entertainment">Entertainment</option>
              <option value="utilities">Utilities</option>
              <option value="health">Health</option>
              <option value="shopping">Shopping</option>
              <option value="salary">Salary</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label>Type</label>
            <select value={type} onChange={(e) => setType(e.target.value as 'income' | 'expense')}>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Add Transaction</button>
          </div>
        </form>
      </div>

      <div className="expenses-list">
        <h2>Recent Transactions</h2>
        {expenses.length === 0 ? (
          <div className="empty-state">No transactions yet. Add your first transaction above!</div>
        ) : (
          expenses.map(expense => (
            <div key={expense.id} className="expense-item">
              <div className="expense-details">
                <div className="description">{expense.description}</div>
                <div className="meta">
                  {expense.category} • {new Date(expense.date).toLocaleDateString()}
                </div>
              </div>
              <div className={`expense-amount ${expense.type}`}>
                {expense.type === 'income' ? '+' : '-'}${expense.amount.toFixed(2)}
              </div>
              <button className="btn-delete" onClick={() => handleDelete(expense.id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
