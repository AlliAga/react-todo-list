import React, { useState, useCallback } from 'react'
import { v4 as uuid } from 'uuid'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'

const App = () => {
	const [items, setItems] = useState([])
	const [itemsToShow, setItemsToShow] = useState("all")
	const [id, setId] = useState(uuid())
	const [item, setItem] = useState('')
	const [editItem, setEditItem] = useState(false)

	const handleChangeHandler = useCallback(event => {
		setItem(event.target.value)
	}, [])

	const handleSubmitHandler = useCallback(event => {
		event.preventDefault()

		const newItem = {
			id: id,
			title: item,
			completed: false
		}

		if (item.length > 0) {
			setItems([...items, newItem])
			setId(uuid())
			setItem('')
			setEditItem(false)
		}
	}, [id, item, items])

	const updateTodosToShowHandler = useCallback((string) => {
		setItemsToShow(string)
	}, [])

	const handleDoneTaskHandler = useCallback((id) => {
		const updatedItems = items.map(todo =>
			todo.id === id ? { ...todo, completed: !todo.completed } : todo
		)

		setItems(updatedItems)
	}, [items])

	const handleDeleteHandler = useCallback((id) => {
		const filteredItems = items.filter(item => item.id !== id)
		setItems(filteredItems)
	}, [items])

	const handleEditHandler = useCallback((id) => {
		const filteredItems = items.filter(item => item.id !== id)
		const selectedItem = items.find(item => item.id === id)

		setItems(filteredItems)
		setId(id)
		setItem(selectedItem.title)
		setEditItem(true)
	}, [items])

	const handleDeleteDoneTasksHandler = useCallback(() => {
		const filteredItems = items.filter(item => item.completed === false)
		setItems(filteredItems)
	}, [items])

	const clearListHandler = useCallback(() => {
		setItems([])
	}, [])

	// Filter items based on selection
	let filteredItems = items

	if (itemsToShow === "todo") {
		filteredItems = items.filter(item => !item.completed)
	} else if (itemsToShow === "done") {
		filteredItems = items.filter(item => item.completed)
	}

	return (
		<div className="container">
			<div className="row">
				<div className="col-10 col-md-8 mx-auto mt-4">

					<h3 className="text-capitalize text-center">TodoInput</h3>

					<TodoInput
						item={item}
						editItem={editItem}
						handleChange={handleChangeHandler}
						handleSubmit={handleSubmitHandler}
					/>

					<TodoList
						items={filteredItems}
						clearList={clearListHandler}
						handleDelete={handleDeleteHandler}
						handleEdit={handleEditHandler}
						handleDoneTask={handleDoneTaskHandler}
						handleDeleteDoneTasks={handleDeleteDoneTasksHandler}
						updateTodosToShow={updateTodosToShowHandler}
					/>

				</div>
			</div>
		</div>
	)
}

export default App