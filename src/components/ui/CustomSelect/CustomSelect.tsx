import { useState, useRef, useEffect } from "react"
import styles from "./CustomSelect.module.css"

interface Option {
	value: string
	label: string
}

interface CustomSelectProps {
    title: string,
	name: string
	options: Option[]
	value: string
	onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
}

export const CustomSelect = ({ title, name, options, value, onChange }: CustomSelectProps) => {
	const [open, setOpen] = useState(false)
	const ref = useRef<HTMLDivElement>(null)

	// Cierra el menú si se hace clic fuera
	useEffect(() => {
		const handleClickOutside = (e: MouseEvent) => {
			if (ref.current && !ref.current.contains(e.target as Node)) {
				setOpen(false)
			}
		}
		document.addEventListener("mousedown", handleClickOutside)
		return () => document.removeEventListener("mousedown", handleClickOutside)
	}, [])

	const handleSelect = (option: Option) => {
		// Crear evento compatible con tu handleChange
		const event = {
			target: {
				name,
				value: option.value,
				type: "select-one",
			},
		} as React.ChangeEvent<HTMLSelectElement>

		onChange(event)
		setOpen(false)
	}

	return (
		<div className={styles.selectWrapper} ref={ref}>
			<label className={styles.label}>{title}</label>
			<div
				className={`${styles.selectHeader} ${open ? styles.active : ""}`}
				onClick={() => setOpen(!open)}
			>
				<span>{options.find((opt) => opt.value === value)?.label || "Miscelánea"}</span>
				<span className={styles.arrow}>{open ? "▲" : "▼"}</span>
			</div>

			{open && (
				<div className={styles.optionsContainer}>
					{options.map((opt) => (
						<div
							key={opt.value}
							className={`${styles.option} ${
								opt.value === value ? styles.selected : ""
							}`}
							onClick={() => handleSelect(opt)}
						>
							{opt.label}
						</div>
					))}
				</div>
			)}
		</div>
	)
}
