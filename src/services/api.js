const BASE_URL = process.env.REACT_APP_BASE_URL

export const apiurl = {
    MANUFACTURERSIGNUP_URL: `${BASE_URL}/manufacturer-signup`,
    MANUFACTURERLOGIN_URL: BASE_URL + "/manufacturer-login",
    SENDOTP_URL:BASE_URL+"/sendotp"
}