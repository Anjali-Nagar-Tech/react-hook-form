import DatePicker from "react-datepicker"
import "react-datepicker/dist/react-datepicker.css"
import {Controller, useFieldArray, useForm, type SubmitHandler} from "react-hook-form"
import type { FormData } from "../types"
// import simulatedApi from "../api/api"
import { ToastContainer, toast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import { DevTool } from "@hookform/devtools"

const Myform = () => {

  const {register,formState:{errors,isSubmitting},control,getValues,handleSubmit,setError} = useForm<FormData>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      age: 18,
      gender: "",
      address: { city: "", state: "" },
      hobbies: [{ name: "" }],
      startDate: new Date(),
      subscribe: false,
      referral: "",
    }
  })

  const {fields,append,remove} = useFieldArray({control, name:"hobbies"})

  const onSubmit: SubmitHandler<FormData> = () => {
  try {
    
    

    toast.success("Form submitted successfully ")

  } catch (error: any) {
    console.error("Error:", error)

    setError("root", {
      message: error.message,
    })

    toast.error(error.message || "Something went wrong ")
  }
}

  return (
     <form
      onSubmit={handleSubmit(onSubmit)}
      style={{ display: "flex", flexDirection: "column", gap: 5 }}
      className="form-container"
    >
      <div>
        <label>First Name</label>
        <input
          {...register("firstName",{
            required: "First Name is required"
          })} className="form-group"
        />
        {errors.firstName && (
          <p style={{ color: "orangered" }}>{errors.firstName.message}</p>
        )}
      </div>

      <div>
        <label>Last Name</label>
        <input
          {...register("lastName", { required: "Last Name is required" })} className="form-group"
        />
        {errors.lastName && (
          <p style={{ color: "orangered" }}>{errors.lastName.message}</p>
        )}
      </div>

      <div>
        <label>Email</label>
        <input
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" },
          })} className="form-group"
        />
        {errors.email && (
          <p style={{ color: "orangered" }}>{errors.email.message}</p>
        )}
      </div>

      <div>
        <label>Age</label>
        <input
          type="number"
          {...register("age", {
            required: "Age is required",
            min: { value: 18, message: "You must be at least 18 years old" },
          })} className="form-group"
        />
        {errors.age && (
          <p style={{ color: "orangered" }}>{errors.age.message}</p>
        )}
      </div>

      <div>
        <label>Gender</label>
        <select {...register("gender", { required: "Gender is required" })} className="form-group">
          <option value="">Select...</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        {errors.gender && (
          <p style={{ color: "orangered" }}>{errors.gender.message}</p>
        )}
      </div>

      <div>
        <label>Address</label>

        <input
          {...register("address.city", { required: "City is required" })}
          placeholder="City" className="form-group"
        />
        {errors.address?.city && (
          <p style={{ color: "orangered" }}>{errors.address.city.message}</p>
        )}

        <input
          {...register("address.state", { required: "State is required" })}
          placeholder="State" className="form-group"
        />
        {errors.address?.state && (
          <p style={{ color: "orangered" }}>{errors.address.state.message}</p>
        )}
      </div>

      <div>
        <label>Start Date</label>
        {/* Useful for external libraries, can be replaced with useController */}
        <Controller
          control={control}
          name="startDate"
          render={({ field }) => (
            <DatePicker
              placeholderText="Select date"
              onChange={(date: Date | null) => field.onChange(date)}
              selected={field.value} className="form-group"
            />
          )}
        />
      </div>

      <div>
        <label>Hobbies</label>
        {fields.map((item, index) => (
          <div key={item.id}>
            <input
              {...register(`hobbies.${index}.name`, {
                required: "Hobby name is required",
              })}
              placeholder="Hobby Name"
            />
            {errors.hobbies?.[index]?.name && (
              <p style={{ color: "orangered" }}>
                {errors.hobbies[index].name.message}
              </p>
            )}

            {fields.length > 1 && (
              <button type="button" onClick={() => remove(index)}>
                Remove Hobby
              </button>
            )}
          </div>
        ))}
        <button type="button" onClick={() => append({ name: "" })} className="form-group">
          Add Hobby
        </button>
      </div>

      <div>
        <label htmlFor="sub" id="text">Subscribe to Newsletter</label>
        <input type="checkbox" id="sub" {...register("subscribe")} className="form-group"/>Yes I subscribe
      </div>

      {getValues("subscribe") && (
        <div>
          <label>Referral Source</label>
          <input
            {...register("referral", {
              required: "Referral source is required if subscribing",
            })} className="form-group"
            placeholder="How did you hear about us?"
          />
          {errors.referral && (
            <p style={{ color: "orangered" }}>{errors.referral.message}</p>
          )}
        </div>
      )}

      {errors.root && <p style={{ color: "red" }}>{errors.root.message}</p>}

      <button type="submit" disabled={isSubmitting} className="form-group">
        {isSubmitting ? "Submitting..." : "Submit"}
      </button>
      <ToastContainer position="top-right" autoClose={3000} />
      <DevTool control={control} />
    </form>
  )
}

export default Myform