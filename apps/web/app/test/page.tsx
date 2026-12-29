const TestPage = () => {
  return (
    <main>
      <header>
        <p>Base CSS test page</p>
        <h1>HTML element showcase</h1>
        <p>
          Use this page to verify typography, spacing, colors, and form styles.
        </p>
      </header>

      <nav aria-label="Test page navigation">
        <a href="#content">Content</a>
        <a href="#lists">Lists</a>
        <a href="#form">Form</a>
      </nav>

      <section id="content">
        <h2>Content</h2>
        <p>
          This paragraph includes <strong>strong text</strong>,{" "}
          <em>emphasis</em>, and a <a href="https://example.com">link</a>.
        </p>
        <blockquote>
          Good CSS should make the basic HTML structure feel intentional.
        </blockquote>
        <figure>
          <div role="img" aria-label="Placeholder visual" />
          <figcaption>
            A placeholder visual for testing figure styles.
          </figcaption>
        </figure>
      </section>

      <section id="lists">
        <h2>Lists and table</h2>
        <ul>
          <li>Unordered list item</li>
          <li>Another list item</li>
        </ul>
        <ol>
          <li>First ordered item</li>
          <li>Second ordered item</li>
        </ol>
        <table>
          <caption>Sample data</caption>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Base CSS</td>
              <td>Ready</td>
            </tr>
            <tr>
              <td>Components</td>
              <td>In progress</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section id="form">
        <h2>Form controls</h2>
        <form>
          <label htmlFor="name">Name</label>
          <input id="name" name="name" placeholder="Enter your name" />
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows={4} />
          <label htmlFor="type">Type</label>
          <select id="type" name="type" defaultValue="feedback">
            <option value="feedback">Feedback</option>
            <option value="bug">Bug report</option>
          </select>
          <label>
            <input type="checkbox" name="subscribe" /> Subscribe to updates
          </label>
          <button type="submit">Submit</button>
        </form>
      </section>

      <footer>
        <small>Base CSS test page</small>
      </footer>
    </main>
  );
};

export default TestPage;
