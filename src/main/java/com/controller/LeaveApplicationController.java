package com.controller;

import org.springframework.web.bind.annotation.RestController;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.entity.LeaveApplication;
import com.serivce.LeaveApplicationService;

@RestController

@CrossOrigin
public class LeaveApplicationController {

	@Autowired
	LeaveApplicationService leaveService;

	@PostMapping("/apply")
	public ResponseEntity<String> applyForLeave(@RequestBody LeaveApplication leave) {

		String msg = leaveService.applyForLeave(leave);
		return ResponseEntity.ok(msg);
	}

	@GetMapping("/all")
	public ResponseEntity<List<LeaveApplication>> getAllLeaves() {
		return ResponseEntity.ok(leaveService.findAllLeaveDetails());
	}

	@GetMapping("/by-id")
	public ResponseEntity<List<LeaveApplication>> getLeaveByEid(@RequestParam int id) {
	    return ResponseEntity.ok(leaveService.findByEid(id));
	}
	@DeleteMapping("/cancel/{id}")
	public ResponseEntity<String> cancelLeave(@PathVariable int id) {
	    String msg = leaveService.cancelLeave(id);
	    return ResponseEntity.ok(msg);
	}
	

	@PutMapping("/update")
	public ResponseEntity<LeaveApplication> updateLeave(@RequestParam int id,
			@RequestBody LeaveApplication updatedLeave) {

		LeaveApplication leave = leaveService.updateLeave(id, updatedLeave);

		return ResponseEntity.ok(leave);
	}

	@PutMapping("/status")
	public ResponseEntity<LeaveApplication> updateLeaveStatus(@RequestParam int id, @RequestParam String action) {

		LeaveApplication leave = leaveService.updateLeaveStatus(id, action);

		return ResponseEntity.ok(leave);
	}
}
