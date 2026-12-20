// Drop a photo named avatar.jpg (or .jpeg, .png, .webp) into src/assets/ and it appears automatically.
// Without one, a monogram is shown.
const photos = import.meta.glob("../assets/avatar.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});
const photo = Object.values(photos)[0];

export default function Avatar({ initials, name }) {
  if (photo) {
    return <img className="avatar" src={photo} alt={`Portrait of ${name}`} width="104" height="104" />;
  }
  return (
    <div className="avatar monogram" aria-hidden="true">
      {initials}
    </div>
  );
}
