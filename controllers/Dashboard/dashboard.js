const DashboardServise = require("../../services/Dashboard/dashboard");
const respones = require("../../constants/responses");
const errorrespones = require("../../constants/errorResponses");
const count = async (req, res) => {
  try {
    const dashboardCount = await DashboardServise.count();
    if (!dashboardCount) {
      res.send(respones.genericResponse(400, false, {}, null, respones.FAILED));
      return;
    }
    res.send(
      respones.genericResponse(
        200,
        true,
        dashboardCount,
        null,
        respones.SUCCESS
      )
    );
  } catch (error) {
    res.send(respones.genericResponse(500, false, {}, null, respones.FAILED));
  }
};
const employeeCount = async (req, res) => {
  const { userId } = req.query;
  try {
    const dashboardCount = await DashboardServise.employeeCountService(userId);
    if (!dashboardCount) {
      res.send(respones.genericResponse(400, false, {}, null, respones.FAILED));
      return;
    }
    res.send(
      respones.genericResponse(
        200,
        true,
        dashboardCount,
        null,
        respones.SUCCESS
      )
    );
  } catch (error) {
    res.send(respones.genericResponse(500, false, {}, null, respones.FAILED));
  }
};

const LintChart=async(req,res)=>{
  const data= await DashboardServise.LineChartData()



 try {
     res.send(respones.genericResponse(200,true,data,null,respones.SUCCESS)) 
 } catch (error) {
       
     res.send(respones.genericResponse(500,false,{},null,respones.FAILED))
 }
 }

module.exports = { count, employeeCount,LintChart };
