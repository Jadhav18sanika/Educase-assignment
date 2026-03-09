import profileImg from "../assets/profile.jpg";
function Profile() {

  return (
    <div>

      <h2>Account Settings</h2>

      <img
        src={profileImg}
        alt="profile"
        style={{ width: "180px" }}
      />

      <h3>Marry Doe</h3>
      <p>marry@example.com</p>

      <p>
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
        Sed Diam Nonumy.
      </p>

    </div>
  );
}

export default Profile;