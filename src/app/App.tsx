import { useState } from 'react';
import dashboardImg from 'figma:asset/fdb426ca270fa3814e8aa3f7bf86a794a58853bb.png';
import itDeptGroupImg from 'figma:asset/1c2e4d9924b502607e705f13ad5288586a79e301.png';
import marketingDeptGroupImg from 'figma:asset/2a9f30d5dc09d71374c05e5df636a6b1fb828df0.png';
import usersListImg from 'figma:asset/c33bd2a1eea4c13656b07f6f4630fd551096de16.png';

export default function App() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const steps = [
    {
      id: 1,
      title: "Access AWS IAM Dashboard",
      description: "Sign in to your AWS Console and navigate to the Identity and Access Management (IAM) service. The IAM Dashboard provides an overview of your account's security status, including user groups, users, roles, and policies.",
      image: dashboardImg,
      keyPoints: [
        "Navigate to the IAM service from the AWS Console",
        "Review the security recommendations (MFA enabled, no active access keys)",
        "View your IAM resources summary showing User groups, Users, Roles, and Policies"
      ]
    },
    {
      id: 2,
      title: "Create a User Group",
      description: "Before creating users, it's best practice to create user groups. Groups allow you to manage permissions for multiple users at once. Navigate to 'User groups' in the left sidebar and click 'Create group'.",
      keyPoints: [
        "Click on 'User groups' in the Access Management section",
        "Click the 'Create group' button",
        "Name your group (e.g., 'IT-Dept', 'Marketing-Dept')",
        "Optionally attach permissions policies to the group"
      ]
    },
    {
      id: 3,
      title: "Create IAM Users",
      description: "Navigate to 'Users' in the left sidebar and click 'Create user'. You'll need to provide a username and configure access settings. IAM users are identities with long-term credentials used to interact with AWS services.",
      image: usersListImg,
      keyPoints: [
        "Click on 'Users' in the Access Management section",
        "Click the 'Create user' button (orange button in top right)",
        "Enter a username (e.g., 'Daniel.mutua', 'Tomas.mbale')",
        "Configure console access and set password requirements",
        "Complete the user creation process"
      ]
    },
    {
      id: 4,
      title: "Add Users to IT-Dept Group",
      description: "After creating users, you can add them to appropriate groups. Navigate to the specific group (e.g., IT-Dept) and click 'Add users' to assign users to this group.",
      image: itDeptGroupImg,
      keyPoints: [
        "Navigate to 'User groups' and select 'IT-Dept'",
        "Click on the 'Users' tab to see current group members",
        "Click 'Add users' button (blue button in top right)",
        "Select the user(s) you want to add (e.g., Daniel.mutua)",
        "Confirm the addition"
      ]
    },
    {
      id: 5,
      title: "Add Users to Marketing-Dept Group",
      description: "Similarly, you can add users to the Marketing-Dept group. This demonstrates how users can be organized into different groups based on their department or role.",
      image: marketingDeptGroupImg,
      keyPoints: [
        "Navigate to 'User groups' and select 'Marketing-Dept'",
        "Click on the 'Users' tab",
        "Click 'Add users' button",
        "Select the user(s) you want to add (e.g., Tomas.mbale)",
        "Confirm the addition"
      ]
    },
    {
      id: 6,
      title: "Verify User Configuration",
      description: "Return to the Users page to verify that all users have been created and assigned to their respective groups. You can see group memberships, last activity, password age, and other important user details.",
      image: usersListImg,
      keyPoints: [
        "Navigate to 'Users' to see all created users",
        "Verify that users show their group memberships in the 'Groups' column",
        "Check the password age to ensure users have recently set up their accounts",
        "Monitor last activity and console sign-in information"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">AWS IAM User Management Tutorial</h1>
              <p className="text-slate-600 mt-1">Step-by-step guide to creating users and managing groups</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Introduction */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Overview</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            This tutorial will guide you through the process of managing users and groups in AWS Identity and Access Management (IAM).
            IAM is a web service that helps you securely control access to AWS resources.
          </p>
          <div className="grid md:grid-cols-3 gap-4 mt-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="text-blue-900 font-semibold mb-2">What You'll Learn</div>
              <ul className="text-blue-800 text-sm space-y-1">
                <li>• Navigate IAM Dashboard</li>
                <li>• Create user groups</li>
                <li>• Create IAM users</li>
                <li>• Assign users to groups</li>
              </ul>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="text-green-900 font-semibold mb-2">Prerequisites</div>
              <ul className="text-green-800 text-sm space-y-1">
                <li>• AWS Account access</li>
                <li>• IAM permissions</li>
                <li>• AWS Console login</li>
              </ul>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <div className="text-purple-900 font-semibold mb-2">Estimated Time</div>
              <ul className="text-purple-800 text-sm space-y-1">
                <li>• 15-20 minutes</li>
                <li>• Basic AWS knowledge</li>
                <li>• No coding required</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-6">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden transition-all duration-300 hover:shadow-md"
            >
              {/* Step Header */}
              <button
                onClick={() => setActiveStep(activeStep === step.id ? null : step.id)}
                className="w-full px-8 py-6 flex items-center gap-6 text-left hover:bg-slate-50 transition-colors"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">{step.id}</span>
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                  <p className="text-slate-600 mt-1">{step.description}</p>
                </div>
                <svg
                  className={`w-6 h-6 text-slate-400 transition-transform duration-300 ${activeStep === step.id ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Step Details */}
              {activeStep === step.id && (
                <div className="px-8 py-6 bg-slate-50 border-t border-slate-200">
                  {/* Screenshot */}
                  {step.image && (
                    <div className="mb-6">
                      <div className="bg-white rounded-lg border-2 border-slate-300 overflow-hidden shadow-lg">
                        <img
                          src={step.image}
                          alt={`Screenshot for ${step.title}`}
                          className="w-full h-auto"
                        />
                      </div>
                    </div>
                  )}

                  {/* Key Points */}
                  <div className="bg-white rounded-lg border border-slate-200 p-6">
                    <h4 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                      <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Key Steps
                    </h4>
                    <ul className="space-y-3">
                      {step.keyPoints.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="flex-shrink-0 w-6 h-6 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="text-slate-700 leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Best Practices */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg p-8 mt-12 text-white">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Best Practices & Security Tips
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-3 text-blue-100">Security Recommendations</h3>
              <ul className="space-y-2 text-blue-50">
                <li>✓ Enable Multi-Factor Authentication (MFA) for all users</li>
                <li>✓ Use groups to assign permissions instead of individual user policies</li>
                <li>✓ Follow the principle of least privilege</li>
                <li>✓ Regularly review and rotate access keys</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3 text-blue-100">User Management Tips</h3>
              <ul className="space-y-2 text-blue-50">
                <li>✓ Use clear, consistent naming conventions for users and groups</li>
                <li>✓ Document group purposes and permission levels</li>
                <li>✓ Monitor user activity through CloudTrail logs</li>
                <li>✓ Remove users and revoke access when employees leave</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-slate-600">
          <p>Click on any step above to expand and view detailed instructions with screenshots.</p>
        </div>
      </main>
    </div>
  );
}