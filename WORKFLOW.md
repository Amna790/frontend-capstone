# AI Development Workflow Comparison

## Round 1: Vague Prompt Approach

In the first round, I used a simple prompt to generate a React settings form. The AI created the basic component with fields such as display name, email, theme selection, and buttons. The output was generated quickly, but it required more manual review because some requirements like validation, accessibility, and testing were not clearly handled.

## Round 2: Detailed Prompt Approach

In the second round, I provided a more specific prompt with requirements, constraints, and expected behavior. I asked the AI to include validation, reusable components, accessibility improvements, local storage functionality, and testing. This resulted in a more structured implementation and reduced the amount of manual fixing.

## Comparison

The main difference between both rounds was the quality of instructions given to the AI. Round 1 was faster initially, but it required more review and corrections. Round 2 took more time in planning the prompt, but the final output was more complete and closer to the expected requirements.

During review, I found that the AI needed clearer instructions about validation and edge cases. For example, handling incorrect email input and maintaining user settings after refresh required additional attention.

## Lessons Learned

This task showed that using AI effectively is not only about generating code. Giving clear specifications, constraints, and verification steps improves the quality of results. A detailed prompt reduces review effort and helps produce more reliable features.

## Review and Verification

I verified the generated feature by running the application, checking the settings form behavior, and reviewing the code changes between both branches.