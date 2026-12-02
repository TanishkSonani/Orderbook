// A consumer key is not a logged-in Kotak session. Never turn saved-token presence
// or an unauthenticated HTTP response into a successful connection claim.
export async function checkKotakConnection(credentials,{now=Date.now}={}){
 const status=await credentials.status();
 if(!status.saved)return {configured:false,connected:false,tokenValidated:false,networkAttempted:false,state:'not-configured',checkedAt:now(),message:'Configure a Kotak consumer key before checking the connection.',checks:[{name:'Consumer key',state:'missing'}]};
 return {configured:true,connected:false,tokenValidated:false,networkAttempted:false,state:'authentication-required',checkedAt:now(),message:'Token is saved, but its broker connection is not validated. Kotak requires a completed TOTP login and MPIN validation; this app has no authenticated Kotak session or active live adapter.',checks:[{name:'Consumer key stored securely',state:'passed'},{name:'Authenticated Kotak session',state:'missing'},{name:'Live market-data adapter',state:'pending'}],required:['Registered mobile number and UCC','Current TOTP code','MPIN validation','Connected market-data adapter'],documentation:'https://github.com/Kotak-Neo/kotak-neo-python/blob/main/docs/functions/authentication/whatsmyip.md'};
}
