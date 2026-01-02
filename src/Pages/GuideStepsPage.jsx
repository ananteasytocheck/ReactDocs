import { CheckCircle, ChevronLeft, ChevronRight, Home } from "lucide-react";
import { useState } from "react";
import step3 from "../assets/images/step-3 install easyportals.png";
import step4 from "../assets/images/step-4 select only admins.png";
import step5 from "../assets/images/step-5 waiting to completing installation.png";
import step6 from "../assets/images/step-6 go to easyportal admin and then I got it.png";
import step8 from "../assets/images/step-8 email is sent to gmail.png";
import step9 from "../assets/images/step-9 activate account.png";
import step10 from "../assets/images/step-10 after activate accounnt reload zoho crm easyportal admin page.png";
import step11 from "../assets/images/step 11-select domain and then select i icon.png";
import step12 from "../assets/images/step-12 elect organization after filling client id and client secret.png"
import step13 from "../assets/images/step-13 organization registration.png"
import step15 from "../assets/images/step-15 configure field permissions.png";
import step16 from "../assets/images/step-16 make fields mandatory and edit.png";
import step17 from "../assets/images/step-17 then save changes.png";
import step18 from "../assets/images/step-18 add user.png";
import step19 from "../assets/images/step-19 when user is added go to portal users.png"
import step20 from "../assets/images/step-20 assign leads contacts deals.png";
import step21 from "../assets/images/step-21 select and add organization email.png";


function GuideStepsPage({ onBackHome }) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: "Install EasyPortals for Zoho CRM",
      subSteps: [
        {
          stepLabel: "Step 1.1",
          description:
            "Go to Zoho CRM Marketplace | Search for 'EasyPortals' in the search bar | Open the EasyPortals app from the results | Click on the 'Install' button",
          details: "Follow the prompts to install the app into your Zoho CRM.",
          image: step3,
        },
        {
          stepLabel: "Step 1.2",
          description:
            "After installation, open EasyPortals Admin | Confirm the installation | Click 'Next' to continue",
          details: "This ensures EasyPortals is ready for setup.",
          image: step4,
        },
        {
          stepLabel: "Step 1.3",
          description:
            "Waiting for installation to complete.",
          details: "This ensures EasyPortals is ready for setup.",
          image: step5,
        }
      ],
    },
    {
      title: "Sign Up for EasyPortals",
      subSteps: [
        {
          stepLabel: "Step 2.1",
          description:
            "Open EasyPortals Admin | Click on the Sign Up button | Select 'I Got It' to proceed",
          details:
            "Signing up in EasyPortals Admin initializes your portal setup and ensures proper integration with your Zoho CRM account.",
          image: step6,
        },
        {
          stepLabel: "Step 2.2",
          description:
            "EasyPortals opens in a new tab | Fill in the required credentials | IMPORTANT: Use the same email address as your Zoho CRM account | Click on 'Create Account' | A verification email is sent to the same email address",
          details:
            "Creating the account and verifying the email ensures that EasyPortals is securely linked with your Zoho CRM organization.",
          image: step8,
        },
        {
          stepLabel: "Step 2.3",
          description:
            "Open the verification email | Click on the 'Activate Account' button",
          details:
            "Activating the account via the verification email confirms your identity and securely links EasyPortals with your Zoho CRM organization.",
          image: step9,
        },
      ],
    },
    {
      title: "Open EasyPortals Admin and Select Zoho CRM Domain",
      subSteps: [
        {
          stepLabel: "Step 3.1",
          description:
            "Go to Zoho CRM and refresh the page | Click on the EasyPortals Admin tab | Select the correct Zoho CRM domain",
          details:
            "Selecting the correct Zoho CRM domain ensures proper integration between EasyPortals and your Zoho CRM account.",
          image: step10,
        },
        {
          stepLabel: "Step 3.2",
          description:
            "Click on the ⓘ (Learn More) icon | Read all the instructions carefully | Create the Client ID and Client Secret as per the instructions | Click on the 'Connect to Zoho' button",
          details:
            "Creating the Client ID and Client Secret correctly ensures a secure and successful connection between EasyPortals and your Zoho CRM organization.",
          image: step11,
        },
        {
          stepLabel: "Step 3.2",
          description:
            "Select the correct Organization",
          details:
            "Creating the Client ID and Client Secret correctly ensures a secure and successful connection between EasyPortals and your Zoho CRM organization.",
          image: step12,
        },
      ],
    },
    {
      title: "Register the organization and configure settings",
      subSteps: [
        {
          stepLabel: "Step 4.1",
          description:
            "Register the organization by filling in all details carefully | Click on the 'Register Organization' button",
          details:
            "Completing the organization registration correctly ensures that EasyPortals is properly connected to your Zoho CRM account.",
          image: step13,
        },
        {
          stepLabel: "Step 4.2",
          description:
            "Go to the Personalization section | Click on 'Configure Field Permissions'",
          details:
            "Configuring field permissions allows you to control which CRM fields are accessible in EasyPortals, ensuring proper data visibility and security.",
          image: step15,
        },
        {
          stepLabel: "Step 4.3",
          description:
            "Grant module permissions for Leads, Contacts, Deals etc. | Add the required fields | Mark fields as required where necessary",
          details:
            "Setting module and field permissions ensures users have access to the correct data while enforcing mandatory fields for accurate record management.",
          image: step16,
        },
        {
          stepLabel: "Step 4.3",
          description:
            "After assigning the required permissions | Click on 'Save Changes'",
          details:
            "Saving the permissions applies all module and field access settings, ensuring users can work with the correct data securely.",
          image: step17,
        },
      ],
    },
    {
      title: "Add User in EasyPortals",
      subSteps: [
        {
          stepLabel: "Step 5.1",
          description:
            "After configuring module permissions | Click on 'Add User' | Enter the correct name and email address",
          details:
            "Completing the organization registration correctly ensures that EasyPortals is properly connected to your Zoho CRM account.",
          image: step18,
        },
        {
          stepLabel: "Step 5.2",
          description:
            "After the user activates the account | Go to the 'Portal Users' tab | Select the user to assign leads, contacts, deals, etc.",
          details:
            "Assigning records to the correct portal user ensures proper access, ownership, and smooth workflow management within EasyPortals.",
          image: step19,
        },
        {
          stepLabel: "Step 5.3",
          description:
            "Click on the 'Assign' button | Assign leads, contacts, deals, etc. to the selected user",
          details:
            "Assigning records ensures that the selected user has access to the correct data, maintaining proper workflow and record ownership in EasyPortals.",
          image: step20,
        },
      ],
    },

    {
      title: "Adding Organization Email and Map in EasyPortals",
      subSteps: [
        {
          stepLabel: "Step 6.1",
          description:
            "Go to 'Setup' in Zoho CRM | Click on 'Emails' | Open the 'Organization Email' section | Add the organization email if it is not already added",
          details:
            "Adding the organization email ensures that all communications from EasyPortals are properly sent and received within your Zoho CRM account.",
          image: step21,
        },
        {
          stepLabel: "Step 6.2",
          description:
            "Open EasyPortals Admin | Click on 'Configure and Map Email' to map the organization email",
          details:
            "Configuring and mapping the organization email ensures that all data and communications flow correctly between EasyPortals and your Zoho CRM account.",
          image: step18,
        },
      ],
    },

  ];

  const goToNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: "smooth" }); // Scroll to top smoothly
    }
  };

  const goToPrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: "smooth" }); // Scroll to top smoothly
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <button
          onClick={onBackHome}
          className="mb-6 flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-semibold"
        >
          <Home className="w-5 h-5" />
          Back to Home
        </button>

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            EasyPortal Setup Guide
          </h1>
          <p className="text-gray-600">
            Follow each step carefully to complete the setup
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2 text-sm font-medium">
            <span>
              Progress: {currentStep + 1} of {steps.length}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all"
              style={{
                width: `${((currentStep + 1) / steps.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Step Indicators */}
        <div className="flex justify-center mb-10">
          <div className="flex gap-3">
            {steps.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentStep(index)}
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${index === currentStep
                  ? "bg-indigo-600 text-white scale-110"
                  : index < currentStep
                    ? "bg-green-500 text-white"
                    : "bg-gray-300 text-gray-700"
                  }`}
              >
                {index < currentStep ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  index + 1
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Title (NOT a step) */}
          <h2 className="text-3xl font-bold text-gray-800">
            {steps[currentStep].title}
          </h2>

          {steps[currentStep].subSteps.map((sub, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow p-6 space-y-4"
            >
              {/* Image */}
              {sub.image && (
                <img
                  src={sub.image}
                  alt={sub.stepLabel}
                  className="w-full h-83 object-cover rounded-xl"
                />
              )}

              {/* Step Label */}
              <h3 className="text-xl font-semibold text-indigo-600">
                {sub.stepLabel}
              </h3>

              {/* Split description */}
              <div className="space-y-2">
                {sub.description.split("|").map((point, i) => (
                  <div key={i} className="flex gap-3">
                    <span className="w-7 h-7 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-700 font-semibold">
                      {i + 1}
                    </span>
                    <p className="text-gray-700">
                      {point.trim()}
                    </p>
                  </div>
                ))}
              </div>

              {/* Details */}
              {sub.details && (
                <p className="text-gray-600 mt-2">
                  {sub.details}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-10 pt-6 border-t">
          <button
            onClick={goToPrevious}
            disabled={currentStep === 0}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold ${currentStep === 0
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>

          {currentStep === steps.length - 1 ? (
            <button
              onClick={onBackHome}
              className="flex items-center gap-2 px-6 py-3 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600"
            >
              <CheckCircle className="w-5 h-5" />
              Complete Guide
            </button>
          ) : (
            <button
              onClick={goToNext}
              className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700"
            >
              Next
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default GuideStepsPage;