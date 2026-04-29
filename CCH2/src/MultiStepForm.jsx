import { useState } from "react";

function MultiStepForm() {
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    title: "",
    name: "",
    email: ""
  });

  const nextStep = () => {
    if (step === 1 && !form.title) return;
    if (step === 2 && !form.name) return;
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div>
      {step === 1 && (
        <div>
          <h3>Title</h3>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
          />
        </div>
      )}

      {step === 2 && (
        <div>
          <h3>Name</h3>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
          />
        </div>
      )}

      {step === 3 && (
        <div>
          <h3>Email</h3>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
          />
        </div>
      )}

      <br />

      {step > 1 && <button onClick={prevStep}>Back</button>}
      {step < 3 && <button onClick={nextStep}>Next</button>}
      {step === 3 && <button onClick={() => console.log(form)}>Submit</button>}
    </div>
  );
}

export default MultiStepForm;