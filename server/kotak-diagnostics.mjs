// A consumer key is not a logged-in Kotak session. Never turn saved-token presence
// or an unauthenticated HTTP response into a successful connection claim.
export async function checkKotakConnection(credentials,{now=Date.now}={}){
 const status=await credentials.status();
 if(!status.saved)return {configured:false,connected:false,tokenValidated:false,networkAttempted:false,state:'not-configured',checkedAt:now(),message:'Configure a Kotak consumer key before checking the connection.',checks:[{name:'Consumer key',state:'missing'}]};
 return {configured:true,connected:false,tokenValidated:false,networkAttempted:false,state:'authentication-required',checkedAt:now(),message:'Token is saved. Use Verify broker access below to test market data with the consumer key; TOTP and MPIN are optional for session/IP checks. The shared scanner has no active Kotak adapter.',checks:[{name:'Consumer key stored securely',state:'passed'},{name:'Market-data access',state:'not-tested'},{name:'Optional authenticated broker session',state:'not-tested'},{name:'Live market-data adapter',state:'pending'}],required:['Verified market-data access','Connected market-data adapter'],documentation:'https://github.com/Kotak-Neo/kotak-neo-python/blob/main/docs/functions/authentication/whatsmyip.md'};
}
