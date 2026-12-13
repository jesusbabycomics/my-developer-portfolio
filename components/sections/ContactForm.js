
"use client"

import { useEffect, useState } from "react"

const availableServices = [
    "Starter Website",
    "Business Website",
    "Custom Web Application",
    "Website Maintenance",
    "Other",
]

export default function ContactForm({ initialService = "" }) {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        service: availableServices.includes(initialService)
            ? initialService
            : "",
        message: "",
    })

    const [status, setStatus] = useState("")

    // Update the selected service when the URL changes.
    useEffect(() => {
        setFormData((previous) => ({
            ...previous,
            service: availableServices.includes(initialService)
                ? initialService
                : "",
        }))
    }, [initialService])

    function handleChange(event) {
        const { name, value } = event.target

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }))

        setStatus("")
    }

    function handleSubmit(event) {
        event.preventDefault()

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.message.trim()
        ) {
            setStatus("Please complete your name, email and message.")
            return
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
            setStatus("Please enter a valid email address.")
            return
        }

        setStatus(
            "Your enquiry is ready, but message delivery has not been connected yet."
        )
    }

    return (
        <form onSubmit={handleSubmit} className="contact-form">
            <div className="row g-4">

                {/* Name */}
                <div className="col-md-6">
                    <label
                        htmlFor="contact-name"
                        className="white-clr mb-2"
                    >
                        Your Name
                    </label>

                    <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        className="form-control"
                        autoComplete="name"
                        required
                    />
                </div>

                {/* Email */}
                <div className="col-md-6">
                    <label
                        htmlFor="contact-email"
                        className="white-clr mb-2"
                    >
                        Email Address
                    </label>

                    <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        className="form-control"
                        autoComplete="email"
                        required
                    />
                </div>

                {/* Service */}
                <div className="col-12">
                    <label
                        htmlFor="contact-service"
                        className="white-clr mb-2"
                    >
                        What Do You Need?
                    </label>

                    <select
                        id="contact-service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="form-select"
                    >
                        <option value="">Select a service</option>

                        {availableServices.map((service) => (
                            <option key={service} value={service}>
                                {service === "Other"
                                    ? "Something Else"
                                    : service}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Message */}
                <div className="col-12">
                    <label
                        htmlFor="contact-message"
                        className="white-clr mb-2"
                    >
                        Tell Me About Your Project
                    </label>

                    <textarea
                        id="contact-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Describe what you want to build..."
                        className="form-control"
                        rows={6}
                        required
                    />
                </div>

                {/* Submit */}
                <div className="col-12">
                    <button type="submit" className="cmn-btn">
                        Prepare Enquiry
                        <i className="fas fa-arrow-up ms-2" />
                    </button>

                    {status && (
                        <p className="pra-clr mt-4" role="status">
                            {status}
                        </p>
                    )}
                </div>

            </div>
        </form>
    )
}
