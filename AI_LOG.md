### Entry 1 — 2026-12-13 — Kamila
- Tool: ChatGPT
- Goal: Validate wish prices in Mongoose.
- Prompt: "Explain the Wish and Collection models and show me how to check the price rule."
- Output used: models/Wish.js and models/Collection.js (commit 2409e1b)
- Problems found: Loading the models did not test the price rule.
- Changes made: Tested prices of −100 and 89,000. Only the negative price failed.
- What I learned: A schema needs tests with both valid and invalid values.

### Entry 2 — 2026-12-14 — Kamila
- Tool: ChatGPT
- Goal: Validate optional image URLs.
- Prompt: "How to check the image URL validation in my wish controller ."
- Output used: controllers/wishController.js (commit aa26caa)
- Problems found: The AI prefix check accepted "https://" without a host.
- Changes made: Used new URL() and checked the protocol. Later form tests returned HTTP 400 for "https://" and accepted a valid link.
- What I learned: A valid prefix alone does not make a URL valid.

### Entry 3 — 2026-12-15 — Kamila
- Tool: ChatGPT
- Goal: Add image uploads to wishes using the shared middleware.
- Prompt: "Explain me how to connect the shared upload middleware to the wish form and routes."
- Output used: routes/wishRoutes.js and controllers/wishController.js (commit 18fffd4)
- Problems found: A failed edit could leave an unused upload on disk.
- Changes made: Added cleanup for failed saves. Tests with an oversized file and a negative price kept the previous photo.
- What I learned: A failed database save does not remove an uploaded file automatically.

### Entry 4 — 2026-12-16 — Kamila
- Tool: ChatGPT
- Goal: Resolve conflicts in the shared styles and navigation.
- Prompt: "How do I fix the conflicts in style.css and navbar.ejs after git stash pop?"
- Output used: public/css/style.css and views/partials/navbar.ejs (commit 34d6da4)
- Problems found: The AI suggested a Git check that missed a closing brace error in the CSS.
- Changes made: Checked the closing braces in VS Code and corrected the CSS. Later browser tests covered 375 px and 1300 px widths.
- What I learned: Git can mark a conflict as resolved while the CSS still contains an error.

### Entry 5 — 2026-12-17 — Kamila
- Tool: ChatGPT
- Goal: Fix photo replacement when editing a wish.
- Prompt: "Check wish controller and explain me where is mistake."
- Output used: submitWish() in controllers/wishController.js
- Problems found: A test left two uploads after one replacement because my edit had removed the old path assignment.
- Changes made: Restored previous = wish.imagePath. ChatGPT verified cleanup on a separate copy with additional URL changes.
- What I learned: I need to save the old path before replacing the photo.

### Entry 6 — 2026-12-16 — Zarina
- Tool: DeepSeek
- Goal: Error handling for Gifts and Recipients
- Prompt: "Help me add error handling to Express controllers for Gift and Recipient. Show examples of handling errors when searching, updating and deleting a gift or recipient. Explain how to use this in my project"
- Output used: Error handling examples and logic in middleware/errorHandler.js (commit a420bab)
- Problems found: During testing, I found that the application showed only an error message instead of a separate 404 page
- Changes made: Changed the error handling logic to show a separate 404 page for invalid IDs and missing documents
- What I learned: How to handle errors in Express and show custom error pages

### Entry 7 — 2026-12-16 — Zarina
- Tool: DeepSeek
- Goal: Budget tracking and progress bar
- Prompt: "Help me add budget tracking to my project using MongoDB and Mongoose. I need to get the total budget, calculate gift expenses and the remaining amount, and show budget usage with a progress bar"
- Output used: Budget calculation and progress bar logic in views/gifts/index.ejs (commit a420bab)
- Problems found: During testing, I found that the displayed percentage was limited to 100%, even when expenses were higher than the budget, for example, 180%
- Changes made: Added a calculation to show the actual budget percentage and a warning when expenses are higher than the budget. The progress bar width is still limited to 100%
- What I learned: How to calculate gift expenses, budget usage and the remaining budget

### Entry 8 — 2026-12-15 — Zarina
- Tool: DeepSeek
- Goal: Image uploads for Gifts
- Prompt: "Help me add image uploads for gifts using Multer. Show me how to set up diskStorage(), use upload.single('image'), save files and store image paths in MongoDB"
- Output used: Multer setup in middleware/upload.js and image handling in controllers/giftController.js (commit c36a91a)
- Problems found: During testing, I found that the existing image could be lost when I edited a gift without uploading a new image
- Changes made: Changed the controller logic to keep the existing image when no new file was uploaded
- What I learned: How to upload images with Multer and keep existing images when updating documents

### Entry 9 — 2026-12-(13-14) — Zarina
- Tool: DeepSeek
- Goal: CRUD operations for Gifts and Recipients
- Prompt: "Help me add CRUD operations for Gift and Recipient using Express and Mongoose. Show me how to use create(), find(), findById(), findByIdAndUpdate() and findByIdAndDelete() to work with documents"
- Output used: Code examples for Gift and Recipient controllers and routes (commits ecc3f6a and 4dd8ee4)
- Problems found: No major problems were found in the suggested examples
- Changes made: Changed the examples to match the existing models, controllers and routes in my project
- What I learned: How to create, find, update and delete documents using Mongoose

### Entry 10 — 2026-12-(13-16) — Zarina
- Tool: DeepSeek
- Goal: Learning about data validation in Mongoose
- Prompt: "Explain how to use required, min, max and maxlength in Mongoose schemas. Show examples of these validators when creating and updating documents with save() and findByIdAndUpdate()"
- Output used: Explanations and code examples for validation in models/Gift.js, models/Recipient.js and controllers (commits ecc3f6a and a420bab)
- Problems found: No major problems were found in the explanation. Some examples needed changes to match my project schemas
- Changes made: Checked and changed validation rules, including required, min, minlength and maxlength. Also used runValidators: true when updating documents
- What I learned: How to check required fields, number values and text length when creating and updating documents.