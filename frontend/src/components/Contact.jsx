import { useEffect } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "react-toastify";

export const Contact = () => {
  const APIURL1 = "https://portfolio-backend-mr0a.onrender.com";
  const APIURL2 = "http://localhost:3000";
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm({ mode: "onBlur" });
  //Reset the form After Succeessful submission
  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
    }
  }, [isSubmitSuccessful]);

  const onSubmit = async (formData) => {
    try {
      const { data } = await axios.post(`${APIURL1}/submitForm`, formData);
      if (data.success) {
        toast.success("Message Sent Successfully 😊");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong😓");
    }
  };

  return (
    <>
      <div
        name="Contact"
        className="max-w-screen container mx-auto py-4 px-4 md:px-20"
      >
        {/* Heading */}
        <div>
          <h1 className="text-center md:text-start text-xl md:text-2xl font-extrabold tracking-wider bg-linear-to-r from-emerald-500 via-rose-400 to-purple-500 bg-clip-text text-transparent">
            Contact Me
          </h1>
          <p className="text-center md:text-start tracking-wider bg-linear-to-r from-emerald-500 via-rose-400 to-purple-500 bg-clip-text text-transparent">
            Please fill out the box to contact me
          </p>
        </div>

        {/* Contact Form */}
        <div className=" mt-2 flex justify-center-safe">
          <div className="w-screen md:w-150 bg-violet-300 px-5 py-2 rounded-xl flex flex-col md:items-center border-4 border-purple-700 shadow-lg/50">
            <p className=" text-lg font-bold text-center md:text-start  tracking-wider bg-linear-to-r from-emerald-500 via-rose-400 to-purple-500 bg-clip-text text-transparent">
              Send Your Message
            </p>
            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Name Field */}

              <div className="my-2">
                <label className="input-label" htmlFor="username">
                  Full Name
                </label>
                <input
                  {...register("username", {
                    required: "Name is required ",
                    maxLength: { value: 20, message: "Name is too Long" },
                  })}
                  type="text"
                  id="username"
                  name="username"
                  placeholder="Enter Your Full Name"
                  className="input-field"
                />
              </div>
              {errors.username && (
                <span className="errors">{errors.username?.message}</span>
              )}
              {/* Email Field */}

              <div className="my-2">
                <label className="input-label" htmlFor="email">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email Address"
                  className="input-field"
                  {...register("email", {
                    required: "Email is required ",
                    pattern: {
                      value: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
                      message: "Invalid email address ",
                    },
                    validate: {
                      blacklistedEmail: (value) => {
                        return (
                          !value.endsWith("@blacklisted.com") ||
                          "I think, This email is blacklisted,Not Allowed"
                        );
                      },
                      avaialbleEmail: async (value) => {
                        try {
                          const { data } = await axios.get(
                            `${APIURL1}/isExist?email=${value}`,
                          );
                          return data?.success || "Email already exist 😓";
                        } catch (error) {
                          console.log(error);
                          toast.error("Too many requests😓");
                        }
                      },
                    },
                  })}
                />
              </div>
              {errors.email && (
                <span className="errors">{errors.email?.message}</span>
              )}
              {/* Date Field */}
              <div className="my-2">
                <label className="input-label" htmlFor="date">
                  Date
                </label>
                <input
                  {...register("date", {
                    required: "Date is required",
                    valueAsDate: true,
                  })}
                  type="date"
                  id="date"
                  name="date"
                  placeholder="Email Address"
                  className="input-field"
                />
              </div>
              {errors.date && (
                <span className="errors">{errors.date?.message}</span>
              )}
              {/* Message Field */}

              <div className="my-2">
                <label className="input-label" htmlFor="message">
                  Message
                </label>
                <textarea
                  {...register("message", {
                    required: "Message is required",
                    maxLength: { value: 1000, message: "Message is too long" },
                    minLength: {
                      value: 10,
                      message: "Message is too short",
                    },
                  })}
                  id="message"
                  name="message"
                  placeholder="Type your message here"
                  className="input-field"
                ></textarea>
              </div>
              {errors.message && (
                <span className="errors">{errors.message?.message}</span>
              )}
              {/* Button Field */}
              <div className="my-2">
                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="submitButton"
                >
                  {isSubmitting ? (
                    <div>
                      Sending...
                      <p className="inline-block text-center w-4 h-5 rounded-full animate-spin border-b-2 border-b-cyan-600"></p>
                    </div>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};
