# Contribute a real selling scenario

Start with one reproducible problem, for example a carrier charging a second delivery attempt or a bundle moving into a higher shipping tier. Search existing issues before opening a new one.

- For a skill change, include a sample request, the missing decision and the expected output. Keep the name and description specific so both agents can select it.
- For a calculation, add fictional inputs and an independently worked expected result. Run `python -m unittest discover -s tests -v`.
- For a regional example, name the market and language, explain the wording and cite any platform-specific claims with dates.
- Keep customer records, supplier contracts, credentials, affiliate links and private screenshots out of contributions. Use original work you can share under MIT.

## Try a first contribution

1. Add a second-language product discovery example with two local synonyms and a false match.
2. Write a synthetic test for a cohort where every parcel is refused and fully recovered.
3. Document a tracking case where a prepaid refund and a COD refusal need different events.

Update the index, skill count test and example prompts when adding a new skill. Check installation in a disposable project before opening a pull request.

## Maintain the demo

Run `python tools/build_demo.py` from the repository root after changing the skills or prompt index. Commit the updated `demo/library.js`. Keep the published demo in English with prices in US dollars and exclude private catalog data. The landing page is static. To deploy it from an existing Vercel project, choose `demo` as the root directory with no build command.

The page uses Albert Sans under the [SIL Open Font License](demo/font-license.txt) and a GitHub mark from [Font Awesome Free](demo/icon-license.txt). The organizer image is an AI illustration.
