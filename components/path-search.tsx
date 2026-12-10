type PathSearchProps = {
  id: string;
  value?: string;
};

export function PathSearch({ id, value = "" }: PathSearchProps) {
  return (
    <form className="path-search" action="/learning-paths" method="get" role="search">
      <label className="sr-only" htmlFor={id}>Search learning paths, lessons, and topics</label>
      <div className="path-search-field">
        <svg className="path-search-icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.8" cy="10.8" r="6.6" />
          <path d="m16 16 4.2 4.2" />
        </svg>
        <input
          id={id}
          type="search"
          name="q"
          placeholder="Search courses and topics"
          defaultValue={value}
          autoComplete="off"
        />
        <button type="submit">Search</button>
      </div>
    </form>
  );
}
