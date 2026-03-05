package com.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.entity.Employee;
import com.serivce.EmployeeService;

@RestController
@CrossOrigin
public class EmployeeController {
	@Autowired
	EmployeeService eservice;
	@PostMapping("/addemp")
	public String addemp(@RequestBody Employee e)
	{
		return eservice.addemp(e);
	}
	@GetMapping("/findallemp")
	public List<Employee> findallemp()
	{
		return eservice.findallemployee();
	}
	@GetMapping("/findbyeid")
	public Employee findbyeid(@RequestParam int eid)
	{
		return eservice.findbyempid(eid);
	}
	@PutMapping("/updatebyeid")
	public String updateemp(@RequestParam int eid,@RequestBody Employee newemp)
	{
		return eservice.updatebyeid(eid, newemp);
	}
	@DeleteMapping("/deleteempbyeid")
	public String deleteempbyeid(@RequestParam int eid)
	{
		return eservice.deleteempbyeid(eid);
	}
	@GetMapping("/findbyfirstname")
	public List<Employee> findbyfistname(@RequestParam String firstname)
	{
		return eservice.findByFirstname(firstname);
	}
	@GetMapping("/findbylastname")
	public List<Employee> findbylastname(@RequestParam String lastname)
	{
		return eservice.findByLastname(lastname);
	}
	@GetMapping("/findbydesignation")
	public List<Employee> findbydesigntion(@RequestParam String designation)
	{
		return eservice.findByDesignation(designation);
	}
	@GetMapping("/findbydept")
	public List<Employee> findbydept(@RequestParam String dept)
	{
		return eservice.findByDept(dept);
	}
}
