function navbar(){
    return `<div id="navbar">
    <ul>
      <li id="logo">
        <img
          src="assets/logo.svg"
          alt=""
        />
      </li>
      <li>Book Doctor Consultation</li>
      <li>Take Wellness Assessment</li>
      <li id="dropDownBtn">
        <span>
          Choose Concern<span class="material-icons">
            keyboard_arrow_down
          </span>
        </span>
        <ul id="dropDownMenu">
          <li>Hair</li>
          <li>Skin</li>
          <li>Nutrition</li>
          <li>PCOS</li>
          <li>Intimate Care</li>
        </ul>
      </li>
      <li>All Products</li>
      <li>Refer & Earn</li>
      <li id="iconSection">
        <ul>
          <li id="sortVideo">
            <img
              src="assets/icon-wallet.svg"
              alt="Wallet"
              width="36"
              height="24"
              style="width: 36px; height: 24px; object-fit: contain;"
            />
          </li>
          <li id="searchFun" id="searchBtn">
            <img
              src="assets/icon-search.svg"
              alt="Search"
              width="36"
              height="24"
              style="width: 36px; height: 24px; object-fit: contain;"
            />
          </li>
          <li id="accountBtn">
            <img
              src="assets/icon-user.svg"
              alt="Account"
              width="36"
              height="24"
              style="width: 36px; height: 24px; object-fit: contain;"
            />

            <ul id="profile" class="profileDetails">
              <li id="userName"></li>
              <li>My Profile</li>
              <li>Refer & Earn</li>
              <li>WB Purse</li>
              <li>My Orders</li>
              <li>My Subscriptions</li>
              <li id="logout">Logout</li>
            </ul>
          </li>
          <li id="whatsappBtn">
            <img
              src="assets/icon-whatsapp.svg"
              alt="WhatsApp"
              width="36"
              height="24"
              style="width: 36px; height: 24px; object-fit: contain;"
            />
          </li>
          <li id="cartBtn">
            <i class="fa fa-shopping-bag" style="font-size: 20px"></i>
            <div id="cartCount">0</div>
          </li>
        </ul>
      </li>
    </ul>
  </div>`
}

export default navbar;