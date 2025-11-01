import React, { useState } from "react";
import { X, Check } from "lucide-react";
import { Button, Alert, Card, InputField, Modal } from "./components";
import type { AlertType } from "./types";

// Demo Application
const ComponentLibraryDemo: React.FC = () => {
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [inputValue, setInputValue] = useState<string>("");
  const [showAlert, setShowAlert] = useState<boolean>(true);
  const [alertType, setAlertType] = useState<AlertType>("info");

  const validateInput = (value: string): string => {
    if (value.length > 0 && value.length < 3) {
      return "Must be at least 3 characters";
    }
    return "";
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Reusable Components Library
        </h1>
        <p className="text-gray-600 mb-8">
          A collection of flexible, customizable React components (TypeScript)
        </p>

        <section className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Buttons</h2>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="success" icon={Check}>
                Success
              </Button>
              <Button variant="danger" icon={X}>
                Danger
              </Button>
              <Button variant="outline">Outline</Button>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button icon={Check} iconPosition="left">
                Icon Left
              </Button>
              <Button icon={Check} iconPosition="right">
                Icon Right
              </Button>
              <Button disabled>Disabled</Button>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Input Fields
          </h2>
          <div className="space-y-4 max-w-md">
            <InputField
              label="Username"
              placeholder="Enter username"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              error={validateInput(inputValue)}
              success={inputValue.length >= 3}
              required
            />
            <InputField
              label="Email"
              type="email"
              placeholder="your@email.com"
              success
            />
            <InputField
              label="Disabled Input"
              placeholder="Cannot edit"
              disabled
              value="Disabled field"
            />
          </div>
        </section>

        <section className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card
              variant="default"
              title="Product Card"
              subtitle="$99.99"
              content="This is a reusable card component that can display product information."
              footer={
                <Button variant="primary" size="sm" className="w-full">
                  Add to Cart
                </Button>
              }
            />
            <Card
              variant="elevated"
              title="Profile Card"
              subtitle="John Doe"
              content="Software Developer with 5 years of experience building modern web applications."
              footer={
                <Button variant="outline" size="sm" className="w-full">
                  View Profile
                </Button>
              }
            />
            <Card
              variant="outlined"
              title="Article Card"
              subtitle="Published 2 days ago"
              content="Learn how to build reusable components that scale across your entire application."
              footer={
                <Button variant="secondary" size="sm" className="w-full">
                  Read More
                </Button>
              }
            />
          </div>
        </section>

        <section className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Modal</h2>
          <Button onClick={() => setModalOpen(true)}>Open Modal</Button>

          <Modal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            title="Example Modal"
            size="md"
            footer={
              <div className="flex gap-3 justify-end">
                <Button variant="outline" onClick={() => setModalOpen(false)}>
                  Cancel
                </Button>
                <Button variant="primary" onClick={() => setModalOpen(false)}>
                  Confirm
                </Button>
              </div>
            }
          >
            <p className="text-gray-700 mb-4">
              This is a reusable modal component with customizable content and
              actions.
            </p>
            <p className="text-gray-700">
              It supports different sizes and can contain any React elements as
              children.
            </p>
          </Modal>
        </section>

        <section className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Alerts / Toasts
          </h2>
          <div className="space-y-4">
            <div className="flex gap-2 mb-4">
              <Button
                size="sm"
                variant="success"
                onClick={() => {
                  setAlertType("success");
                  setShowAlert(true);
                }}
              >
                Success
              </Button>
              <Button
                size="sm"
                variant="danger"
                onClick={() => {
                  setAlertType("error");
                  setShowAlert(true);
                }}
              >
                Error
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setAlertType("warning");
                  setShowAlert(true);
                }}
              >
                Warning
              </Button>
              <Button
                size="sm"
                variant="primary"
                onClick={() => {
                  setAlertType("info");
                  setShowAlert(true);
                }}
              >
                Info
              </Button>
            </div>

            {showAlert && (
              <Alert
                type={alertType}
                title={`${
                  alertType.charAt(0).toUpperCase() + alertType.slice(1)
                } Alert`}
                message={`This is a ${alertType} message with important information.`}
                dismissible
                onDismiss={() => setShowAlert(false)}
              />
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ComponentLibraryDemo;
