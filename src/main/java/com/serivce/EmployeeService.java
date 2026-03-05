
package com.serivce;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.entity.Employee;
import com.repository.EmployeeRepository;

@Service
public class EmployeeService {
@Autowired
EmployeeRepository eresp;
public String addemp(Employee e)
{
	eresp.save(e);
	return "Employee Record added successfully";
}
public List<Employee> findallemployee()
{
	return eresp.findAll();
}
public Employee findbyempid(int eid)
{
	return eresp.findById(eid) .orElse(null);
}
public String deleteempbyeid(int eid)
{
	Employee existingemp=eresp.findById(eid) .orElse(null);
	if(existingemp==null)
	{
		return "No record found for delete operation";
	}
	else {
		eresp.deleteById(eid);
		return "Employee record deleted successfully";
	}
}
public String updatebyeid(int eid,Employee newemp)
{
	Employee existingemp=eresp.findById(eid) .orElse(null);
	if(existingemp==null)
	{
		return "No record found for given id";
	}
	if(newemp.getFirstname()==null && newemp.getLastname()==null && newemp.getEmail()==null && newemp.getContactno()==null && newemp.getGender()==null && newemp.getDob()==null && newemp.getAdharcardno()==null && newemp.getPanno()==null && newemp.getJoiningDate()==null && newemp.getDept()==null && newemp.getDesignation()==null && newemp.getSalary()==null && newemp.getReportingmanager()==null && newemp.getExp()==null && newemp.getAddress()==null && newemp.getStatus()==null && newemp.getProfile()==null)
	{
		return "No new record provided for updation";
	}
	if(newemp.getFirstname()!=null)
	{
		existingemp.setFirstname(newemp.getFirstname());
	}
	if(newemp.getLastname()!=null)
	{
		existingemp.setLastname(newemp.getLastname());
	}
	if(newemp.getEmail()!=null)
	{
		existingemp.setEmail(newemp.getEmail());
	}
	if(newemp.getContactno()!=null)
	{
		existingemp.setContactno(newemp.getContactno());
	}
	if(newemp.getGender()!=null)
	{
		existingemp.setGender(newemp.getGender());
	}
	if(newemp.getDob()!=null)
	{
		existingemp.setDob(newemp.getDob());
	}
	if(newemp.getAdharcardno()!=null)
	{
		existingemp.setAdharcardno(newemp.getAdharcardno());
		
	}
	if(newemp.getPanno()!=null)
	{
		existingemp.setPanno(newemp.getPanno());
	}
	if(newemp.getJoiningDate()!=null)
	{
		existingemp.setJoiningDate(newemp.getJoiningDate());
		
	}
	if(newemp.getDept()!=null)
	{
		existingemp.setDept(newemp.getDept());
	}
	if(newemp.getDesignation()!=null)
	{
		existingemp.setDesignation(newemp.getDesignation());
	}
	if(newemp.getSalary()!=null)
	{
		existingemp.setSalary(newemp.getSalary());
	}
	if(newemp.getReportingmanager()!=null)
	{
		existingemp.setReportingmanager(newemp.getReportingmanager());
	}
	if(newemp.getExp()!=null)
	{
		existingemp.setExp(newemp.getExp());
	}
	if(newemp.getAddress()!=null)
	{
		existingemp.setAddress(newemp.getAddress());
	}
	if(newemp.getStatus()!=null)
	{
		existingemp.setStatus(newemp.getStatus());
	}
	if(newemp.getProfile()!=null)
	{
		existingemp.setProfile(newemp.getProfile());
	}
	eresp.save(existingemp);
	{
		return "Employee Record Updated successfully";
	}
}
	public List<Employee>findByFirstname(String firstname)
	{
		return eresp.findByFirstname(firstname);
	}
	public List<Employee>findByLastname(String lastname)
	{
		return eresp.findByLastname(lastname);
	}
	public List<Employee>findByDesignation(String designation)
	{
		return eresp.findByDesignation(designation);
	}
	public List<Employee>findByDept(String dept)
	{
		return eresp.findByDept(dept);
	}
}



